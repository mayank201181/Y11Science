import type { Topic } from "../types";

export const physMagnetism: Topic = {
  id: "phys-magnetism",
  title: "Magnetism & Electromagnetism",
  subject: "physics",
  courseYear: 11,
  courseOrder: 35,
  icon: "🧲",
  blurb: "Magnets, fields, motors, generators and transformers — the backbone of all electrical technology.",
  intro:
    "Magnetism and electromagnetism underpin almost every electrical device you use, from the motor in your phone's vibration unit to the transformer on every power line. In this topic you will build from the simple idea of magnetic poles and field lines, through the force on current-carrying conductors (the motor effect), electromagnetic induction, and finally to transformers — discovering along the way why the National Grid transmits electricity at hundreds of thousands of volts.",

  // ─────────────────────────────────────────────────────────────
  // GUIDE
  // ─────────────────────────────────────────────────────────────
  guide: [
    // ── SECTION 1 ──────────────────────────────────────────────
    {
      heading: "Magnets, Poles and Magnetic Fields",
      body: `A **magnet** is an object that produces a magnetic field. Every magnet has two poles — a **north (N) pole** and a **south (S) pole**. The fundamental rule is: **like poles repel; unlike poles attract**. A single isolated magnetic pole does not exist — cutting a magnet in half always produces two complete magnets, each with an N and an S pole.

**Magnetic field lines** (also called lines of force) are used to represent a magnetic field:

- They run from N to S outside the magnet (and S to N inside).
- The closer the field lines, the stronger the field.
- Field lines never cross.
- The direction of the field at any point is the direction a free north pole would move.

Around a **bar magnet** the field lines form closed loops, curving from the N pole, spreading outward, converging at the S pole. Between **opposite poles** the lines are roughly parallel and evenly spaced in the centre (a nearly uniform field). Between **like poles** the lines bow outward and there is a neutral point between them where the fields cancel.

**Magnetic materials** (iron, steel, nickel, cobalt) are attracted to magnets. **Non-magnetic materials** (copper, aluminium, wood, plastic) are not attracted and are not repelled either — they are simply unaffected.`,
      diagrams: [
        {
          caption: "Magnetic field lines around a bar magnet (N on left, S on right)",
          svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 200" role="img" aria-label="Magnetic field lines around one bar magnet with its north pole on the left and south pole on the right: every arrow points away from N and in towards S, and the lines are closest together near the two poles">
  <!-- field lines worked out from the real field of a bar magnet: they leave the N end and return to the S end -->
  <g stroke="#34d399" stroke-width="1.5" fill="none">
    <path d="M107.9,86.5 C105.3,84.7 96.8,80.2 92.3,75.9 C87.9,71.5 84.2,66 81.1,60.5 C77.9,55 75.4,49 73.6,43 C71.7,36.9 70.5,30.5 70,24.3 C69.5,18 70.5,8.4 70.5,5.2 M107.9,97.5 C105.3,99.3 96.8,103.8 92.3,108.1 C87.9,112.5 84.2,118 81.1,123.5 C77.9,129 75.4,135 73.6,141 C71.7,147.1 70.5,153.5 70,159.7 C69.5,166 70.5,175.6 70.5,178.8 M249.5,5.2 C249.5,8.4 250.5,18 250,24.3 C249.5,30.5 248.3,36.9 246.4,43 C244.6,49 242.1,55 238.9,60.5 C235.8,66 232.1,71.5 227.7,75.9 C223.2,80.2 214.7,84.7 212.1,86.5 M249.5,178.8 C249.5,175.6 250.5,166 250,159.7 C249.5,153.5 248.3,147.1 246.4,141 C244.6,135 242.1,129 238.9,123.5 C235.8,118 232.1,112.5 227.7,108.1 C223.2,103.8 214.7,99.3 212.1,97.5 M108,81 C107.6,78.2 105.1,69.8 105.6,64.3 C106,58.7 108.2,52.8 110.7,47.7 C113.2,42.6 116.8,37.7 120.8,33.6 C124.8,29.6 129.8,26 134.8,23.4 C139.9,20.8 145.7,18.9 151.3,18 C157,17.1 163,17.1 168.7,18 C174.3,18.9 180.1,20.8 185.2,23.4 C190.2,26 195.2,29.6 199.2,33.6 C203.2,37.7 206.8,42.6 209.3,47.7 C211.8,52.8 214,58.7 214.4,64.3 C214.9,69.8 212.4,78.2 212,81 M108,103 C107.6,105.8 105.1,114.2 105.6,119.7 C106,125.3 108.2,131.2 110.7,136.3 C113.2,141.4 116.8,146.3 120.8,150.4 C124.8,154.4 129.8,158 134.8,160.6 C139.9,163.2 145.7,165.1 151.3,166 C157,166.9 163,166.9 168.7,166 C174.3,165.1 180.1,163.2 185.2,160.6 C190.2,158 195.2,154.4 199.2,150.4 C203.2,146.3 206.8,141.4 209.3,136.3 C211.8,131.2 214,125.3 214.4,119.7 C214.9,114.2 212.4,105.8 212,103 M111.3,79 C113.5,76.6 119.4,68.7 124.3,64.7 C129.3,60.7 135.1,57.2 141,55 C147,52.9 153.7,51.7 160,51.7 C166.3,51.7 173,52.9 179,55 C184.9,57.2 190.7,60.7 195.7,64.7 C200.6,68.7 206.5,76.6 208.7,79 M111.3,105 C113.5,107.4 119.4,115.3 124.3,119.3 C129.3,123.3 135.1,126.8 141,129 C147,131.1 153.7,132.3 160,132.3 C166.3,132.3 173,131.1 179,129 C184.9,126.8 190.7,123.3 195.7,119.3 C200.6,115.3 206.5,107.4 208.7,105 M127.5,79 C129.7,78.4 135.9,76.1 140.2,75.1 C144.5,74.1 149,73.4 153.4,73.1 C157.8,72.7 162.2,72.7 166.6,73.1 C171,73.4 175.5,74.1 179.8,75.1 C184.1,76.1 190.3,78.4 192.5,79 M127.5,105 C129.7,105.6 135.9,107.9 140.2,108.9 C144.5,109.9 149,110.6 153.4,110.9 C157.8,111.3 162.2,111.3 166.6,110.9 C171,110.6 175.5,109.9 179.8,108.9 C184.1,107.9 190.3,105.6 192.5,105"/>
    <path d="M108,92 H8 M312,92 H212"/>
  </g>
  <!-- arrowheads: out of N, into S -->
  <polygon points="75.1,47.9 74.6,56.8 81.9,53.7" fill="#34d399"/>
  <polygon points="75.1,136.1 81.9,130.3 74.6,127.2" fill="#34d399"/>
  <polygon points="241.4,56 248.3,50.2 240.9,47.1" fill="#34d399"/>
  <polygon points="241.4,128 240.9,136.9 248.3,133.8" fill="#34d399"/>
  <polygon points="164.4,17.3 156.4,13.3 156.4,21.3" fill="#34d399"/>
  <polygon points="164.4,166.7 156.4,162.7 156.4,170.7" fill="#34d399"/>
  <polygon points="164.4,51.7 156.4,47.7 156.4,55.7" fill="#34d399"/>
  <polygon points="164.4,132.3 156.4,128.3 156.4,136.3" fill="#34d399"/>
  <polygon points="164.4,72.8 156.4,68.8 156.4,76.8" fill="#34d399"/>
  <polygon points="164.4,111.2 156.4,107.2 156.4,115.2" fill="#34d399"/>
  <polygon points="55.6,92 63.6,96 63.6,88" fill="#34d399"/>
  <polygon points="255.6,92 263.6,96 263.6,88" fill="#34d399"/>
  <!-- one bar magnet: left half N, right half S -->
  <rect x="108" y="79" width="52" height="26" fill="#38bdf8"/>
  <rect x="160" y="79" width="52" height="26" fill="#fb7185"/>
  <text x="134" y="97" text-anchor="middle" font-size="14" font-weight="bold" fill="#0f172a">N</text>
  <text x="186" y="97" text-anchor="middle" font-size="14" font-weight="bold" fill="#0f172a">S</text>
  <text x="160" y="194" text-anchor="middle" font-size="10" fill="#b7bce0">Outside the magnet, field lines run from N to S</text>
</svg>`,
        },
      ],
      keyPoints: [
        "Like poles repel; unlike poles attract.",
        "Magnetic field lines run from N to S outside the magnet and never cross.",
        "Denser field lines indicate a stronger field.",
        "Magnetic materials (iron, steel, nickel, cobalt) are attracted; non-magnetic materials are unaffected.",
        "Magnetic poles always occur in N–S pairs — isolating a single pole is impossible.",
      ],
      discovery: {
        problem:
          "If you cut a bar magnet in half, do you get one north pole and one south pole as separate pieces, or something else? Predict, then explain.",
        idea:
          "You get two complete magnets, each with its own N and S pole. This is because magnetism arises from aligned magnetic dipoles (tiny atomic magnets) throughout the material — breaking the magnet in half simply creates two shorter arrays of aligned dipoles, each forming a complete magnet.",
      },
      whyItWorks:
        "Magnetism at the atomic level is caused by the spin and orbital motion of electrons. In magnetic materials, quantum-mechanical exchange coupling aligns electron spins in small regions called **magnetic domains**. In an unmagnetised piece of iron the domains point in random directions and cancel. When an external field is applied, domains aligned with the field grow and others rotate — the material becomes magnetised. Cutting it in half does not isolate a domain; each half still contains fully aligned domains with both effective N and S ends.",
      thinkDeeper:
        "At the neutral point between two like poles the magnetic field is zero. Could you suspend a small unmagnetised iron ball there? Why or why not? (Consider what happens to induced magnetism in the ball as it drifts slightly off-centre.)",
    },

    // ── SECTION 2 ──────────────────────────────────────────────
    {
      heading: "Induced Magnetism, Permanent vs Temporary Magnets, and Electromagnets",
      body: `**Induced magnetism** occurs when a magnetic material (iron or steel) is placed in a magnetic field. The end of the material nearest the magnet's N pole becomes an S pole (attraction). When the external field is removed:

- **Soft iron** quickly loses its magnetism — it is a **temporary magnet**. This makes it ideal for electromagnet cores.
- **Steel** retains most of its magnetism — it is a **permanent magnet**.

**Permanent magnets** are made from magnetically hard materials (steel, alnico, neodymium alloys). They maintain their magnetism without an external field.

**Magnetising a material** (making a permanent magnet from steel; extension, because 4PH1 does not list these methods) can be done by:

- **Stroking** repeatedly in one direction with one pole of a permanent magnet (this aligns the domains).
- Placing it inside a **solenoid** carrying a large direct current.

**Demagnetising a magnet** (jumbling the domains back to random; also extension) can be done by:

- **Heating** it strongly (above its Curie temperature the thermal vibration destroys the alignment).
- **Hammering** or dropping it repeatedly (the jolts knock the domains out of alignment).
- Placing it inside a **solenoid carrying alternating current** and slowly withdrawing it (the steadily decreasing a.c. field leaves the domains randomly oriented).

**The magnetic effect of a current.** A current-carrying conductor produces its own magnetic field — this is the basis of every electromagnet.

- Around a **long straight wire** the field lines are **concentric circles** in planes at right angles to the wire, closer together (stronger) near the wire. The **right-hand grip rule** gives their direction: grip the wire with the right hand so the **thumb points along the conventional current**; the **curled fingers** then show the direction the field circulates.
- A flat **circular coil** concentrates the field through its centre.

**Electromagnets** are produced by passing a direct current through a solenoid (a coil of wire). The magnetic field of a solenoid closely resembles that of a bar magnet: field lines emerge from one end (N) and enter the other (S), with a nearly uniform field inside the coil.

To find **which end of a solenoid is the N pole**, use the **end rule** (a right-hand grip rule for the coil): look at one end of the coil — if the conventional current flows **a**nticlockwise (trace the arrows of an **N**) it is a **N**orth pole; if it flows **clock**wise (trace an **S**) it is a **S**outh pole. Equivalently, grip the coil with the right hand so the curled fingers follow the current around the turns; the thumb then points out of the **N** pole.

The strength of an electromagnet can be increased by:

- Increasing the **current** in the coil.
- Increasing the **number of turns** of wire.
- Adding a **soft-iron core** (it becomes magnetised by induction, greatly amplifying the field).

**Uses of electromagnets:**

- **Relay**: a small control current switches an electromagnet that opens/closes a separate, high-current circuit — providing electrical isolation.
- **Electric bell**: the electromagnet attracts the iron armature/striker; this breaks the circuit, the magnet switches off, the spring pulls the armature back, circuit is remade — cycle repeats producing ringing.
- **Scrapyard (lifting) crane**: electromagnet lifts iron/steel scrap; switching off the current releases the load instantly.`,
      diagrams: [
        {
          caption: "Magnetic field of a solenoid (current out of page on top, into page on bottom — N pole at right)",
          svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 200" role="img" aria-label="Magnetic field of a solenoid, shown with the coil cut lengthways: current comes out of the page along the top and goes into the page along the bottom, the field lines inside run straight from left to right, and outside they curve from the north pole on the right round to the south pole on the left">
  <!-- field lines worked out from the real field of a solenoid: S to N inside, N to S outside -->
  <g stroke="#34d399" stroke-width="1.5" fill="none">
    <path d="M67.1,6.2 C67.2,9 66.8,17.4 67.5,22.8 C68.2,28.3 69.3,33.8 71,39.1 C72.7,44.4 74.8,49.6 77.6,54.4 C80.4,59.1 83.6,64 87.7,67.6 C91.7,71.2 96.8,74 102,75.9 C107.1,77.7 112.9,78 118.4,78.6 C123.9,79.2 129.5,79.2 135,79.4 C140.6,79.6 146.1,79.6 151.7,79.6 C157.2,79.7 162.8,79.7 168.3,79.6 C173.9,79.6 179.4,79.6 185,79.4 C190.5,79.2 196.1,79.2 201.6,78.6 C207.1,78 212.9,77.7 218,75.9 C223.2,74 228.3,71.2 232.3,67.6 C236.4,64 239.6,59.1 242.4,54.4 C245.2,49.6 247.3,44.4 249,39.1 C250.7,33.8 251.8,28.3 252.5,22.8 C253.2,17.4 252.8,9 252.9,6.2 M67,164 C67.1,161.3 67,153 67.7,147.6 C68.4,142.2 69.7,136.7 71.4,131.6 C73.2,126.4 75.4,121.3 78.2,116.6 C81,112 84.3,107.2 88.4,103.8 C92.5,100.3 97.6,97.7 102.7,95.9 C107.8,94.2 113.4,93.9 118.9,93.4 C124.3,92.8 129.8,92.8 135.3,92.6 C140.8,92.4 146.3,92.4 151.8,92.4 C157.3,92.3 162.7,92.3 168.2,92.4 C173.7,92.4 179.2,92.4 184.7,92.6 C190.2,92.8 195.7,92.8 201.1,93.4 C206.6,93.9 212.2,94.2 217.3,95.9 C222.4,97.7 227.5,100.3 231.6,103.8 C235.7,107.2 239,112 241.8,116.6 C244.6,121.3 246.8,126.4 248.6,131.6 C250.3,136.7 251.6,142.2 252.3,147.6 C253,153 252.9,161.3 253,164 M159.6,73.4 C162.4,73.3 170.7,73.3 176.2,73.1 C181.7,73 187.2,72.9 192.7,72.3 C198.2,71.8 204.4,71.9 209,70 C213.6,68.1 219.4,65 220.3,60.9 C221.2,56.9 217.1,50.3 214.5,45.5 C212,40.7 208.6,36.1 204.8,32.2 C201,28.3 196.5,24.8 191.9,22 C187.2,19.2 181.9,17 176.7,15.5 C171.4,14 165.8,13.3 160.4,13.2 C154.9,13.2 149.3,13.9 144,15.3 C138.8,16.7 133.5,18.9 128.8,21.6 C124.1,24.3 119.6,27.8 115.7,31.7 C111.9,35.5 108.5,40.1 105.8,44.8 C103.2,49.6 99.1,56.1 99.9,60.2 C100.6,64.4 105.8,67.8 110.3,69.8 C114.7,71.8 121.1,71.7 126.6,72.3 C132.1,72.8 137.6,72.9 143.1,73.1 C148.6,73.3 156.9,73.3 159.6,73.4 M159.6,98.6 C162.4,98.7 170.7,98.7 176.2,98.9 C181.7,99 187.2,99.1 192.7,99.7 C198.2,100.2 204.4,100.1 209,102 C213.6,103.9 219.4,107 220.3,111.1 C221.2,115.1 217.1,121.7 214.5,126.5 C212,131.3 208.6,135.9 204.8,139.8 C201,143.7 196.5,147.2 191.9,150 C187.2,152.8 181.9,155 176.7,156.5 C171.4,158 165.8,158.7 160.4,158.8 C154.9,158.8 149.3,158.1 144,156.7 C138.8,155.3 133.5,153.1 128.8,150.4 C124.1,147.7 119.6,144.2 115.7,140.3 C111.9,136.5 108.5,131.9 105.8,127.2 C103.2,122.4 99.1,115.9 99.9,111.8 C100.6,107.6 105.8,104.2 110.3,102.2 C114.7,100.2 121.1,100.3 126.6,99.7 C132.1,99.2 137.6,99.1 143.1,98.9 C148.6,98.7 156.9,98.7 159.6,98.6"/>
    <path d="M8,86 H312"/>
  </g>
  <polygon points="137.4,79.4 131,76 130.8,82.5" fill="#34d399"/>
  <polygon points="72.6,43.9 73.9,35.1 66.3,37.6" fill="#34d399"/>
  <polygon points="250.2,35.6 243.9,41.9 251.5,44.4" fill="#34d399"/>
  <polygon points="137.7,92.5 131.1,89.5 131.3,96" fill="#34d399"/>
  <polygon points="73.1,126.8 66.7,133.1 74.2,135.7" fill="#34d399"/>
  <polygon points="250,135.8 251.2,126.9 243.7,129.5" fill="#34d399"/>
  <polygon points="189.3,72.6 182.6,69.7 182.9,76.2" fill="#34d399"/>
  <polygon points="156,13.2 163.9,17.2 164,9.2" fill="#34d399"/>
  <polygon points="189.3,99.4 182.9,95.8 182.6,102.3" fill="#34d399"/>
  <polygon points="156,158.8 164,162.8 163.9,154.8" fill="#34d399"/>
  <polygon points="163.6,86 157.1,82.8 157.1,89.2" fill="#34d399"/>
  <polygon points="48.4,86 40.4,82 40.4,90" fill="#34d399"/>
  <polygon points="282.4,86 274.4,82 274.4,90" fill="#34d399"/>
  <!-- turns of wire cut through: dot = current out of the page, cross = current into the page -->
  <g fill="#0f172a" stroke="#fbbf24" stroke-width="1.5"><circle cx="111" cy="64" r="4.8"/><circle cx="111" cy="108" r="4.8"/><circle cx="123.2" cy="64" r="4.8"/><circle cx="123.2" cy="108" r="4.8"/><circle cx="135.5" cy="64" r="4.8"/><circle cx="135.5" cy="108" r="4.8"/><circle cx="147.8" cy="64" r="4.8"/><circle cx="147.8" cy="108" r="4.8"/><circle cx="160" cy="64" r="4.8"/><circle cx="160" cy="108" r="4.8"/><circle cx="172.2" cy="64" r="4.8"/><circle cx="172.2" cy="108" r="4.8"/><circle cx="184.5" cy="64" r="4.8"/><circle cx="184.5" cy="108" r="4.8"/><circle cx="196.8" cy="64" r="4.8"/><circle cx="196.8" cy="108" r="4.8"/><circle cx="209" cy="64" r="4.8"/><circle cx="209" cy="108" r="4.8"/></g>
  <g fill="#fbbf24"><circle cx="111" cy="64" r="1.6"/><circle cx="123.2" cy="64" r="1.6"/><circle cx="135.5" cy="64" r="1.6"/><circle cx="147.8" cy="64" r="1.6"/><circle cx="160" cy="64" r="1.6"/><circle cx="172.2" cy="64" r="1.6"/><circle cx="184.5" cy="64" r="1.6"/><circle cx="196.8" cy="64" r="1.6"/><circle cx="209" cy="64" r="1.6"/></g>
  <path d="M108.4,105.4 l5.2,5.2 m0,-5.2 l-5.2,5.2 M120.6,105.4 l5.2,5.2 m0,-5.2 l-5.2,5.2 M132.9,105.4 l5.2,5.2 m0,-5.2 l-5.2,5.2 M145.2,105.4 l5.2,5.2 m0,-5.2 l-5.2,5.2 M157.4,105.4 l5.2,5.2 m0,-5.2 l-5.2,5.2 M169.6,105.4 l5.2,5.2 m0,-5.2 l-5.2,5.2 M181.9,105.4 l5.2,5.2 m0,-5.2 l-5.2,5.2 M194.2,105.4 l5.2,5.2 m0,-5.2 l-5.2,5.2 M206.4,105.4 l5.2,5.2 m0,-5.2 l-5.2,5.2" stroke="#fbbf24" stroke-width="1.5" fill="none"/>
  <!-- poles -->
  <text x="84" y="79" text-anchor="middle" font-size="14" font-weight="bold" fill="#fb7185">S</text>
  <text x="236" y="79" text-anchor="middle" font-size="14" font-weight="bold" fill="#38bdf8">N</text>
  <!-- key -->
  <g fill="#0f172a" stroke="#fbbf24" stroke-width="1.5"><circle cx="34" cy="178" r="5"/><circle cx="184" cy="178" r="5"/></g>
  <circle cx="34" cy="178" r="1.7" fill="#fbbf24"/>
  <path d="M181.2,175.2 l5.6,5.6 M186.8,175.2 l-5.6,5.6" stroke="#fbbf24" stroke-width="1.5"/>
  <text x="43" y="181.5" font-size="9.5" fill="#fbbf24">current out of the page</text>
  <text x="193" y="181.5" font-size="9.5" fill="#fbbf24">current into the page</text>
  <text x="160" y="196" text-anchor="middle" font-size="9.5" fill="#b7bce0">Coil cut lengthways: even field inside, bar-magnet field outside</text>
</svg>`,
        },
        {
          caption: "Field around a long straight current-carrying wire — concentric circles (right-hand grip rule)",
          svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 200" role="img" aria-label="Magnetic field around a straight wire carrying current out of the page: circles centred on the wire, with arrows going anticlockwise, and wider and wider gaps between the circles further from the wire">
  <text x="160" y="20" text-anchor="middle" font-size="10" fill="#fbbf24">Wire seen end-on: current out of the page, towards you</text>
  <!-- wire: dot = current out of the page -->
  <circle cx="160" cy="98" r="8" fill="none" stroke="#fbbf24" stroke-width="2"/>
  <circle cx="160" cy="98" r="2.5" fill="#fbbf24"/>
  <!-- field lines: the gaps widen because the field gets weaker further out -->
  <g fill="none" stroke="#34d399" stroke-width="1.5">
  <circle cx="160" cy="98" r="20"/>
  <circle cx="160" cy="98" r="36"/>
  <circle cx="160" cy="98" r="64.8"/>
  </g>
  <!-- anticlockwise arrows (right-hand grip: thumb towards you, fingers curl anticlockwise) -->
  <polygon points="180,93.6 176,101.6 184,101.6" fill="#34d399"/><polygon points="140,102.4 144,94.4 136,94.4" fill="#34d399"/>
  <polygon points="196,93.6 192,101.6 200,101.6" fill="#34d399"/><polygon points="124,102.4 128,94.4 120,94.4" fill="#34d399"/>
  <polygon points="224.8,93.6 220.8,101.6 228.8,101.6" fill="#34d399"/><polygon points="95.2,102.4 99.2,94.4 91.2,94.4" fill="#34d399"/>
  <text x="160" y="181" text-anchor="middle" font-size="10" fill="#b7bce0">Right-hand grip rule: the field goes anticlockwise.</text>
  <text x="160" y="194" text-anchor="middle" font-size="10" fill="#b7bce0">Circles are closest near the wire, where the field is strongest.</text>
</svg>`,
        },
      ],
      keyPoints: [
        "Soft iron loses magnetism easily (temporary); steel retains it (permanent).",
        "Around a straight wire the field is concentric circles; the right-hand grip rule (thumb = current, fingers = field) gives its direction.",
        "Solenoid end rule: anticlockwise current = N pole, clockwise current = S pole.",
        "Magnetise steel by stroking or with a d.c. solenoid; demagnetise by heating, hammering, or withdrawing from an a.c. solenoid.",
        "Electromagnet strength increases with greater current, more turns, or a soft-iron core.",
        "Outside the coil, a solenoid's field pattern is like a bar magnet's; inside, the field is strong and nearly uniform.",
        "Relay: uses a small current to switch a larger current via electromagnetic attraction.",
        "Scrapyard crane: switching off the current releases the load — not possible with a permanent magnet.",
      ],
      strategies: [
        "Compare and contrast permanent vs temporary magnets using concrete examples.",
        "Straight wire: right-hand grip rule — thumb along the conventional current, curled fingers give the circular field direction.",
        "Solenoid: use the end rule — anticlockwise current (as you look at the end) = N pole, clockwise = S pole.",
        "Electromagnet device: current on → core magnetised → iron armature attracted → contacts move. Only a bell then repeats (contact breaks → spring returns → contact remade); a relay holds while its coil current flows; a circuit breaker stays off until reset.",
      ],
      whyItWorks:
        "A soft-iron core dramatically amplifies the solenoid's field because the iron's magnetic domains align with the applied field, adding their own strong field to that of the coil. The relative permeability of soft iron can be several thousand times that of air — the core 'concentrates' the field lines. When the current stops, the domains quickly return to random orientations (low coercivity), so the magnetism disappears.",
    },

    // ── SECTION 3 ──────────────────────────────────────────────
    {
      heading: "The Motor Effect and Fleming's Left-Hand Rule",
      body: `When a current-carrying conductor is placed in a magnetic field, it experiences a **force** (the motor effect). This is the principle behind every electric motor.

**Fleming's Left-Hand Rule (FLHR)** gives the direction of the force:

- **First finger** → direction of the magnetic **F**ield (N to S)
- **seCond finger** → direction of **C**onventional **C**urrent (+ to −)
- **thuMb** → direction of the **M**otion (force/thrust)

Hold the three fingers mutually perpendicular.

**Factors affecting the size of the force** (summarised by F = BIL — extension only: this equation is not on the 4PH1 equation list; the exam asks qualitatively how the force changes with field strength and current):

- **Magnetic field strength** (extension: magnetic flux density B in tesla, T — not required for 4PH1): stronger field → larger force.
- **Current I** (A): larger current → larger force.
- **Length of conductor in the field** (and number of turns on a coil): more wire in the field → larger force.
- The force is **zero** when the conductor is parallel to the field (sin θ = 0).
- The force is **maximum** when the conductor is perpendicular to the field.

**The d.c. motor** uses the motor effect to produce continuous rotation:

1. A rectangular **coil** carries current in a magnetic field; opposite sides experience forces in opposite directions → a **torque** (turning effect) rotates the coil.

2. As the coil passes through the vertical (plane of the coil perpendicular to field), the **split-ring commutator** reverses the current direction in the coil. This ensures the torque always acts in the same rotational direction.

3. **Brushes** (carbon) make sliding contact with the two halves of the split ring, allowing current to flow to the rotating coil.

Without the commutator, the coil would oscillate back and forth instead of spinning continuously.`,
      diagrams: [
        {
          caption: "Fleming's Left-Hand Rule — force on a current-carrying conductor in a magnetic field",
          svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 200" role="img" aria-label="Fleming left-hand rule: thumb pointing up shows the motion or force, first finger pointing right shows the field, second finger pointing out of the page towards you shows the current">
  <!-- LEFT hand. Check: current towards you, field to the right, so the force is up -->
  <!-- thumb: up -->
  <line x1="160" y1="110" x2="160" y2="52" stroke="#fbbf24" stroke-width="6" stroke-linecap="round"/>
  <polygon points="160,38 152,56 168,56" fill="#fbbf24"/>
  <text x="174" y="46" font-size="11" fill="#fbbf24">thuMb: Motion (force)</text>
  <!-- first finger: right -->
  <line x1="160" y1="110" x2="222" y2="110" stroke="#38bdf8" stroke-width="6" stroke-linecap="round"/>
  <polygon points="236,110 218,102 218,118" fill="#38bdf8"/>
  <text x="174" y="133" font-size="11" fill="#38bdf8">First finger: Field (N to S)</text>
  <!-- second finger: out of the page, drawn slanting down and to the left -->
  <line x1="160" y1="110" x2="114" y2="141" stroke="#fb7185" stroke-width="6" stroke-linecap="round"/>
  <polygon points="102,149 112.5,132.4 121.4,145.6" fill="#fb7185"/>
  <text x="14" y="164" font-size="11" fill="#fb7185">seCond finger: Current</text>
  <text x="14" y="177" font-size="11" fill="#fb7185">(points towards you)</text>
  <circle cx="160" cy="110" r="5" fill="#eef0ff"/>
  <text x="160" y="195" text-anchor="middle" font-size="10" fill="#b7bce0">Left hand, all three at right angles to each other</text>
</svg>`,
        },
        {
          caption: "Simple d.c. motor — coil in a field, fed through a split-ring commutator and brushes",
          svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 216" role="img" aria-label="Simple d.c. motor seen from the front. North pole on the left, south pole on the right, field from left to right. In the flat coil the current flows away from you along the right-hand side and towards you along the left-hand side, so the left side is pushed up and the right side is pushed down and the coil turns clockwise. The coil ends join the two halves of a split-ring commutator, touched by two brushes connected to a d.c. supply">
  <!-- magnet poles -->
  <rect x="12" y="50" width="40" height="70" rx="3" fill="#38bdf8"/>
  <rect x="268" y="50" width="40" height="70" rx="3" fill="#fb7185"/>
  <text x="32" y="90" text-anchor="middle" font-size="15" font-weight="bold" fill="#0f172a">N</text>
  <text x="288" y="90" text-anchor="middle" font-size="15" font-weight="bold" fill="#0f172a">S</text>
  <!-- field: N to S, left to right -->
  <path d="M54,74 H266 M54,97 H266" stroke="#34d399" stroke-width="1.2" stroke-dasharray="4,3" fill="none"/>
  <polygon points="83.8,74 76.8,70.5 76.8,77.5" fill="#34d399"/><polygon points="83.8,97 76.8,93.5 76.8,100.5" fill="#34d399"/><polygon points="253.8,74 246.8,70.5 246.8,77.5" fill="#34d399"/><polygon points="253.8,97 246.8,93.5 246.8,100.5" fill="#34d399"/>
  <text x="67" y="66" text-anchor="middle" font-size="9" fill="#34d399">field</text>
  <!-- coil: + supply, right brush, right half-ring, away from you along the right side, back towards you along the left side, left half-ring, left brush, - supply -->
  <path d="M170,139 V112 H220 L196,58 H124 L100,112 H150 V139" fill="none" stroke="#fbbf24" stroke-width="3" stroke-linejoin="round"/>
  <!-- current arrows -->
  <polygon points="212.3,94.6 211.7,106.9 221.8,102.4" fill="#fbbf24"/><polygon points="153.9,58 164.9,63.5 164.9,52.5" fill="#fbbf24"/><polygon points="102.3,106.7 111.8,98.9 101.8,94.4" fill="#fbbf24"/>
  <text x="160" y="50" text-anchor="middle" font-size="9" fill="#fbbf24">current</text>
  <!-- forces from Fleming's left-hand rule: left side up, right side down -->
  <line x1="112" y1="83" x2="112" y2="42.1" stroke="#eef0ff" stroke-width="2.5"/><polygon points="112,34 107.5,43 116.5,43" fill="#eef0ff"/>
  <line x1="208" y1="87" x2="208" y2="131.9" stroke="#eef0ff" stroke-width="2.5"/><polygon points="208,140 212.5,131 203.5,131" fill="#eef0ff"/>
  <text x="112" y="28" text-anchor="middle" font-size="9.5" fill="#eef0ff">force up</text>
  <text x="216" y="137" font-size="9.5" fill="#eef0ff">force down</text>
  <!-- split ring: two halves, gaps at top and bottom while the coil is flat -->
  <path d="M157,135.4 A12,12 0 0,0 157,158.6" fill="none" stroke="#a78bfa" stroke-width="4"/>
  <path d="M163,135.4 A12,12 0 0,1 163,158.6" fill="none" stroke="#a78bfa" stroke-width="4"/>
  <!-- brushes, one on each half -->
  <rect x="134" y="142.5" width="11.5" height="9" fill="#b7bce0"/>
  <rect x="174.5" y="142.5" width="11.5" height="9" fill="#b7bce0"/>
  <!-- d.c. supply -->
  <path d="M134,147 H126 V196 H156 M186,147 H194 V196 H163" fill="none" stroke="#b7bce0" stroke-width="1.5"/>
  <line x1="156" y1="191" x2="156" y2="201" stroke="#b7bce0" stroke-width="3.5"/>
  <line x1="163" y1="187" x2="163" y2="205" stroke="#b7bce0" stroke-width="1.5"/>
  <text x="149" y="190" text-anchor="middle" font-size="10" fill="#b7bce0">&#8722;</text>
  <text x="171" y="190" text-anchor="middle" font-size="10" fill="#b7bce0">+</text>
  <!-- labels -->
  <text x="160" y="169" text-anchor="middle" font-size="8.5" fill="#a78bfa">split-ring</text>
  <text x="160" y="178" text-anchor="middle" font-size="8.5" fill="#a78bfa">commutator</text>
  <text x="121" y="150" text-anchor="end" font-size="9" fill="#b7bce0">brush</text>
  <text x="199" y="153" font-size="9" fill="#b7bce0">brush</text>
  <text x="199" y="199" font-size="9" fill="#b7bce0">d.c. supply</text>
  <text x="160" y="12" text-anchor="middle" font-size="9.5" fill="#b7bce0">Seen from the front, this coil turns clockwise</text>
</svg>`,
        },
      ],
      keyPoints: [
        "Motor effect: a current-carrying conductor in a magnetic field experiences a force (F = BIL is extension only — not on the 4PH1 equation list).",
        "Fleming's Left-Hand Rule: First finger = Field; seCond finger = Current; thuMb = Motion.",
        "Force is maximum when current is perpendicular to field; zero when parallel.",
        "The split-ring commutator reverses current every half-turn to maintain continuous rotation.",
        "Increasing the magnetic field strength, current, or number of turns on the coil increases the motor's turning effect (extension equation F = BIL is not required for 4PH1).",
      ],
      discovery: {
        problem:
          "A rectangular coil in a motor has reached the position where the plane of the coil is perpendicular to the magnetic field (the dead-centre position). At this instant, what is the torque on the coil? What would happen if the commutator did not act at this point?",
        idea:
          "At this position the force on each coil side is along the plane of the coil (not tangential), so the turning effect is zero. If the commutator did not reverse the current at this moment, the coil would swing back the way it came (the torque would reverse direction). The commutator flips the current at exactly this dead-centre point so that the torque remains in the original rotational direction — the coil carries through on its momentum and continues to spin.",
      },
      strategies: [
        "Use the FLHR mnemonic: First finger = Field, seCond finger = Current, thuMb = Motion. (Or 'FBI': thumb = F force, first finger = B field, second finger = I current.)",
        "Always check whether the conductor is parallel (zero force) or perpendicular (maximum force) to the field — 4PH1 tests this qualitatively; F = BIL is extension only and not required for 4PH1.",
      ],
      whyItWorks:
        "The force arises because a moving charge in a magnetic field experiences a magnetic force perpendicular to both its velocity and the field. For a straight conductor perpendicular to a field, this leads to the extension equation F = BIL (not required for 4PH1). The mutually perpendicular direction of the force is what Fleming's Left-Hand Rule encodes.",
    },

    // ── SECTION 4 ──────────────────────────────────────────────
    {
      heading: "Electromagnetic Induction and the A.C. Generator",
      body: `**Electromagnetic induction** is the production of an e.m.f. (the 4PH1 specification says **a voltage is induced**), and so a current if the circuit is complete. It happens when a conductor moves through a magnetic field and cuts its field lines, or when the magnetic **flux** through a coil (the amount of field passing through it) changes.

An e.m.f. is induced when:

- A conductor **moves across** a magnetic field so that it cuts the field lines (or the field moves across the conductor). Moving along the lines induces nothing.
- The **flux through a coil changes** (e.g. by changing the current in a nearby coil — mutual induction, used in transformers).

**Factors affecting the size of the induced e.m.f.:**

- **Speed** of relative movement: faster → larger e.m.f.
- **Magnetic flux density B**: stronger field → larger e.m.f.
- **Number of turns N** on the coil (for a coil rotating in a field or a solenoid).

**Direction of the induced e.m.f.** (extension: Lenz's Law and the right-hand rule are not in the 4PH1 specification): given by **Lenz's Law**: the induced current always flows in a direction that **opposes the change causing it** (a consequence of energy conservation). For a straight conductor moving in a field, **Fleming's Right-Hand Rule** gives the direction: First finger = Field; seCond finger = induced Current; thuMb = Motion of conductor.

**The a.c. generator (alternator):**

1. A rectangular coil rotates in a uniform magnetic field driven by a mechanical input.

2. As the coil rotates, the rate of change of flux through it varies sinusoidally → the induced e.m.f. is sinusoidal (alternating).

3. **Slip rings** (two separate rings, one connected to each end of the coil) and carbon brushes allow the coil to rotate freely while maintaining electrical contact — the output current alternates direction every half-turn.

4. The e.m.f. is **maximum** when the coil sides cut field lines at right angles (coil plane parallel to field).

5. The e.m.f. is **zero** when the coil sides move parallel to the field (coil plane perpendicular to field).

*Key contrast with d.c. motor:* generator uses slip rings (produces a.c.); motor uses split-ring commutator (needs d.c. input). Mechanically the designs are very similar — a motor can act as a generator and vice versa.`,
      keyPoints: [
        "An e.m.f. is induced when a conductor cuts magnetic field lines, or when the field through a coil changes. Moving parallel to the field lines induces nothing.",
        "Lenz's Law: induced current opposes the change that caused it (energy conservation).",
        "Fleming's Right-Hand Rule: First finger = Field; seCond finger = induced Current; thuMb = Motion.",
        "The a.c. generator uses slip rings (not a commutator) so the output alternates.",
        "Increasing speed, field strength, or number of turns increases the induced e.m.f.",
      ],
      thinkDeeper:
        "Why does Lenz's Law have to be true? If the induced current reinforced the change that caused it, moving a magnet towards a coil would accelerate the magnet further — energy would appear from nowhere. Lenz's Law is simply the statement that electromagnetic induction obeys conservation of energy.",
      strategies: [
        "Generator vs motor: generator = right-hand rule + slip rings; motor = left-hand rule + commutator.",
        "When asked about direction of induced current, apply Lenz's Law first (oppose the change), then use FRHR to confirm.",
      ],
    },

    // ── SECTION 5 ──────────────────────────────────────────────
    {
      heading: "Transformers and the National Grid",
      body: `A **transformer** transfers electrical energy between two circuits by **electromagnetic induction** (mutual induction). It works only with **alternating current**.

**Construction:**

- **Primary coil** (Np turns) connected to the input (primary) voltage Vp.
- **Secondary coil** (Ns turns) connected to the output (secondary) voltage Vs.
- Both wound on a **soft-iron core** which channels (concentrates) the magnetic flux from the primary to the secondary.

**The turns ratio equation (voltage ratio):**

  Vp / Vs = Np / Ns

- **Step-up transformer**: Ns > Np → Vs > Vp (voltage increases).
- **Step-down transformer**: Ns < Np → Vs < Vp (voltage decreases).

**The ideal transformer power equation:**
For a 100% efficient (ideal) transformer, no energy is lost, so:

  Vp × Ip = Vs × Is   (input power = output power)

In a step-up transformer the voltage rises but the current falls by the same ratio (and vice versa for a step-down).

**Why transformers require a.c. — and why mains electricity is a.c.:**
A steady d.c. current produces a constant (not changing) magnetic flux — no change in flux means no induced e.m.f. in the secondary. An alternating current produces a continuously changing flux, inducing a continuously alternating e.m.f. in the secondary. This is the key reason **mains electricity is generated and distributed as a.c.**: only a.c. can be stepped up and down by transformers, which is essential for efficient transmission. (Mains frequency is 50 Hz in the UK/Singapore.)

**The National Grid and high-voltage transmission:**
Electrical power is transmitted from power stations to consumers via the National Grid. The chain of transformers and the power-loss reasoning are:

1. The power station generates at a moderate voltage (e.g. 25 kV).

2. A **step-up transformer** raises the voltage to very high values (132 kV–400 kV) for the transmission cables.

3. **Step-down transformers** at substations reduce the voltage in stages for local distribution.

4. A final step-down transformer brings it to the 230 V mains supply for homes (large factories take a higher voltage). 230 V is safer than the voltage on the grid, but it can still kill.

The power lost as heat in the transmission cables is given by **P_loss = I²R**, where R is the cable resistance.

- For a fixed power P = VI, raising the voltage V **reduces the current I** in the same ratio.
- Because the loss depends on the **square** of the current (P_loss ∝ I²), the wasted power falls by a bigger factor than the current does. Halving the current cuts the heating loss to a quarter.
- This is why power is transmitted at high voltage / low current, then stepped down to safer levels at the point of use.

**Example:** Transmitting 1 MW at 10 000 V through 10 Ω of cable: I = 1 000 000 / 10 000 = 100 A; P_loss = 100² × 10 = 100 000 W, so a tenth of the power is wasted! Stepping up to 100 000 V: I = 10 A; P_loss = 10² × 10 = 1000 W, which is 100 times less.`,
      diagrams: [
        {
          caption: "Transformer construction — primary and secondary coils on a shared soft-iron core",
          svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 200" role="img" aria-label="Transformer: a primary coil and a secondary coil wound on opposite sides of one closed ring of soft iron. The two coils are not joined by any wire. This one has more turns on the secondary, so it is a step-up transformer">
  <!-- soft-iron core: a closed ring with a hole through the middle -->
  <path d="M92,22 H228 V122 H92 Z M118,44 V100 H202 V44 Z" fill="#a78bfa" fill-opacity="0.35" stroke="#a78bfa" stroke-width="1.5" fill-rule="evenodd"/>
  <text x="160" y="39" text-anchor="middle" font-size="10" fill="#eef0ff">soft-iron core</text>
  <!-- primary coil and its two leads -->
  <path d="M88,52 L122,48 M88,63 L122,59 M88,74 L122,70 M88,85 L122,81 M88,96 L122,92" stroke="#38bdf8" stroke-width="3" stroke-linecap="round" fill="none"/>
  <path d="M44,52 H88 M44,99 H92" stroke="#38bdf8" stroke-width="2" fill="none"/>
  <!-- secondary coil and its two leads -->
  <path d="M198,47.8 L232,50.2 M198,52.9 L232,55.3 M198,58 L232,60.4 M198,63.1 L232,65.5 M198,68.2 L232,70.6 M198,73.4 L232,75.8 M198,78.5 L232,80.9 M198,83.6 L232,86 M198,88.7 L232,91.1 M198,93.8 L232,96.2" stroke="#34d399" stroke-width="2.6" stroke-linecap="round" fill="none"/>
  <path d="M276,50.2 H232 M276,99.2 H228" stroke="#34d399" stroke-width="2" fill="none"/>
  <!-- labels, all clear of the core -->
  <text x="24" y="69" text-anchor="middle" font-size="10" fill="#38bdf8">a.c. input</text>
  <text x="24" y="82" text-anchor="middle" font-size="11" fill="#38bdf8">Vp</text>
  <text x="297" y="69" text-anchor="middle" font-size="10" fill="#34d399">output</text>
  <text x="297" y="82" text-anchor="middle" font-size="11" fill="#34d399">Vs</text>
  <text x="92" y="138" text-anchor="middle" font-size="10" fill="#38bdf8">primary coil</text>
  <text x="92" y="150" text-anchor="middle" font-size="10" fill="#38bdf8">Np turns</text>
  <text x="228" y="138" text-anchor="middle" font-size="10" fill="#34d399">secondary coil</text>
  <text x="228" y="150" text-anchor="middle" font-size="10" fill="#34d399">Ns turns</text>
  <text x="160" y="168" text-anchor="middle" font-size="9.5" fill="#b7bce0">Drawn with more turns on the secondary: a step-up transformer</text>
  <text x="92" y="187" text-anchor="middle" font-size="11" fill="#eef0ff">Vp / Vs = Np / Ns</text>
  <text x="228" y="187" text-anchor="middle" font-size="11" fill="#eef0ff">VpIp = VsIs (if 100% efficient)</text>
</svg>`,
        },
      ],
      keyPoints: [
        "Transformers work only with a.c. — a steady d.c. produces no changing flux and no induction.",
        "Turns ratio equation: Vp/Vs = Np/Ns.",
        "Ideal transformer: VpIp = VsIs (power in = power out).",
        "Step-up raises voltage and reduces current; step-down does the reverse.",
        "High-voltage transmission minimises power loss in cables because P_loss = I²R and I is very small.",
      ],
      discovery: {
        problem:
          "A transformer has 200 turns on the primary and 1000 turns on the secondary. The primary is connected to a 230 V a.c. supply and draws 0.5 A. What is (a) the secondary voltage and (b) the secondary current? What type of transformer is this? Work it out before reading on.",
        idea:
          "(a) Vs = Vp × (Ns/Np) = 230 × (1000/200) = 230 × 5 = 1150 V. (b) Using ideal transformer: Is = (Vp × Ip)/Vs = (230 × 0.5)/1150 = 115/1150 = 0.1 A. This is a step-up transformer (Vs > Vp). Notice how the current dropped by a factor of 5 when the voltage rose by a factor of 5 — power is conserved.",
      },
      whyItWorks:
        "The alternating current in the primary creates an alternating magnetic flux in the soft-iron core. By Faraday's Law, the induced e.m.f. in any coil is proportional to the number of turns multiplied by the rate of change of flux. Since both coils share the same core, they experience the same rate of flux change; the ratio of their e.m.f.s equals the ratio of their turns. The soft-iron core is chosen because its high permeability concentrates virtually all the flux through both coils (minimising 'leakage flux'), and its low coercivity means the domains reverse easily at 50 Hz with little energy loss to heat.",
    },
  ],

  // ─────────────────────────────────────────────────────────────
  // LEARN SMART
  // ─────────────────────────────────────────────────────────────
  learn: {
    keyFacts: [
      "Like magnetic poles repel; unlike poles attract.",
      "Magnetic field lines run from N to S outside a magnet, never cross, and are denser where the field is stronger.",
      "Between unlike poles the field is roughly uniform (parallel lines); between like poles the lines bow out and there is a neutral point where the field is zero.",
      "Soft iron is a temporary magnet (loses magnetism easily); steel is a permanent magnet.",
      "Magnetise steel by stroking with one pole or with a d.c. solenoid; demagnetise by heating, hammering, or withdrawing it from an a.c. solenoid.",
      "Induced magnetism makes the end nearest the magnet the opposite (attracting) pole.",
      "The field around a straight wire is concentric circles; the right-hand grip rule (thumb = current, fingers = field) gives its direction.",
      "Solenoid end rule: viewed end-on, anticlockwise current = N pole, clockwise current = S pole.",
      "Electromagnet strength increases with more current, more turns, or a soft-iron core.",
      "Motor effect force (extension equation, not on the 4PH1 equation list): F = BIL (maximum when conductor is perpendicular to field; zero when parallel).",
      "Fleming's Left-Hand Rule: First finger = Field; seCond finger = Current; thuMb = Motion.",
      "The split-ring commutator in a d.c. motor reverses the current every half-turn to maintain continuous rotation.",
      "A d.c. motor's torque is maximum when the coil's plane is parallel to the field, and zero at the dead-centre (plane perpendicular to field).",
      "An e.m.f. (voltage) is induced when a conductor cuts magnetic field lines, or when the magnetic field through a coil changes.",
      "Lenz's Law: the induced current opposes the change producing it.",
      "Fleming's Right-Hand Rule gives the direction of the induced current for a moving conductor.",
      "The a.c. generator uses slip rings (not a commutator), so the output is alternating.",
      "Transformers work only with a.c. — this is why mains electricity is a.c. (so it can be transformed).",
      "Transformer turns ratio: Vp/Vs = Np/Ns; ideal power: VpIp = VsIs.",
      "High-voltage transmission reduces current → reduces power loss P = I²R in cables (loss ∝ I²).",
    ],
    flashcards: [
      { front: "What is Fleming's Left-Hand Rule used for?", back: "Finding the direction of the force (motor effect) on a current-carrying conductor in a magnetic field. First finger = Field; seCond = Current; thuMb = Motion." },
      { front: "What is the turns ratio equation for a transformer?", back: "Vp / Vs = Np / Ns" },
      { front: "Why does a transformer NOT work with d.c.?", back: "A steady d.c. produces constant magnetic flux — no change in flux means no induced e.m.f. in the secondary coil." },
      { front: "What is Lenz's Law?", back: "The induced current always flows in a direction that opposes the change in flux that caused it. It is a consequence of energy conservation." },
      { front: "How does a split-ring commutator make a d.c. motor work?", back: "It reverses the current through the coil every half-turn so the torque always acts in the same rotational direction, maintaining continuous rotation." },
      { front: "What is the ideal transformer power equation?", back: "Vp × Ip = Vs × Is (input power equals output power for an ideal transformer)." },
      { front: "What is the motor effect?", back: "The force experienced by a current-carrying conductor placed in a magnetic field. 4PH1 asks for its direction (left-hand rule) and how field strength and current change its size; F = BIL is extension only." },
      { front: "Why is soft iron used for electromagnet cores?", back: "Soft iron has high magnetic permeability (amplifies the field greatly) and low coercivity (easily demagnetised when the current stops)." },
      { front: "What is electromagnetic induction?", back: "A voltage (e.m.f.) is induced in a conductor or coil when it moves through a magnetic field and cuts field lines, or when the magnetic field through it changes. A current flows if the circuit is complete." },
      { front: "Why is electrical power transmitted at high voltage?", back: "High voltage → low current for the same power (P = VI). Lower current → much less power wasted as heat in the cables (P_loss = I²R)." },
      { front: "What are slip rings used for in a generator?", back: "They allow the rotating coil to maintain electrical contact with the external circuit, enabling the alternating current to flow out without being rectified." },
      { front: "State two ways to increase the induced e.m.f. in a generator.", back: "Increase the speed of rotation; increase the magnetic flux density; increase the number of turns on the coil." },
      { front: "What shape is the magnetic field around a long straight current-carrying wire, and how do you find its direction?", back: "Concentric circles in planes at right angles to the wire (denser near the wire). Direction: right-hand grip rule — thumb points along the conventional current, curled fingers give the field direction." },
      { front: "How do you tell which end of a solenoid is the north pole?", back: "The end rule: look end-on — if the current flows anticlockwise (traces an N) that end is North; clockwise (traces an S) is South. Or grip with the right hand, fingers following the current; the thumb points out of the N pole." },
      { front: "Give three ways to demagnetise a magnet.", back: "Heat it strongly (above its Curie temperature); hammer or drop it repeatedly; place it in a solenoid carrying alternating current and slowly withdraw it. All jumble the domains back to random alignment." },
      { front: "How can you magnetise a piece of steel?", back: "Stroke it repeatedly in one direction with one pole of a permanent magnet, or place it inside a solenoid carrying a large direct current. Both align the magnetic domains." },
      { front: "In a d.c. motor, when is the turning effect (torque) greatest and when is it zero?", back: "Greatest when the plane of the coil is parallel to the field (sides cutting straight across the field); zero at the dead-centre position, when the plane of the coil is perpendicular to the field." },
      { front: "Why is mains electricity supplied as a.c. rather than d.c.?", back: "Only alternating current produces the continually changing flux that transformers need, so a.c. can be stepped up for efficient transmission and stepped down for safe use; d.c. cannot be transformed." },
      { front: "What is Fleming's Right-Hand Rule used for?", back: "Finding the direction of the induced current (e.m.f.) when a conductor moves in a magnetic field (the generator/dynamo rule). First finger = Field; seCond = induced Current; thuMb = Motion." },
    ],
    keyTerms: [
      { term: "Magnetic field", definition: "A region in which a magnetic material or current-carrying conductor experiences a force; represented by field lines from N to S." },
      { term: "Magnetic flux density (B)", definition: "A measure of the strength of a magnetic field, measured in tesla (T); used in the extension equation F = BIL (not required for 4PH1)." },
      { term: "Solenoid", definition: "A long coil of wire that produces a magnetic field like a bar magnet's when a current flows; the basis of an electromagnet." },
      { term: "Right-hand grip rule", definition: "A rule for the field of a current. Straight wire: thumb along the conventional current, and the curled fingers show which way the field circles the wire. Solenoid: fingers curl with the current, and the thumb points to the N pole." },
      { term: "Neutral point", definition: "A point in a magnetic field where the fields from different sources cancel, so the resultant field is zero (e.g. between two like poles)." },
      { term: "Induced magnetism", definition: "Magnetism produced in a magnetic material when it is placed in a magnetic field; the near end becomes the opposite (attracting) pole. Soft iron soon loses it when the field is removed; steel keeps most of it." },
      { term: "Demagnetising", definition: "Removing a material's magnetism by jumbling its domains — done by heating, hammering, or withdrawing it from a solenoid carrying alternating current." },
      { term: "Fleming's Right-Hand Rule", definition: "The generator/dynamo rule: with the thumb (Motion), first finger (Field) and second finger (induced Current) mutually perpendicular, it gives the direction of the current induced in a moving conductor." },
      { term: "Permanent magnet", definition: "A magnet made from a magnetically hard material (e.g. steel) that retains its magnetism after the magnetising field is removed." },
      { term: "Electromagnet", definition: "A solenoid (often with a soft-iron core) that acts as a magnet only when a current flows through the coil." },
      { term: "Motor effect", definition: "The force experienced by a current-carrying conductor in a magnetic field, direction given by Fleming's Left-Hand Rule (extension equation F = BIL is not required for 4PH1)." },
      { term: "Split-ring commutator", definition: "A device in a d.c. motor that reverses the current through the rotating coil every half-turn, maintaining continuous rotation in one direction." },
      { term: "Electromagnetic induction", definition: "The production of a voltage (e.m.f.) in a conductor or coil when it moves through a magnetic field and cuts field lines, or when the magnetic field through it changes." },
      { term: "Lenz's Law", definition: "The direction of an induced current is always such as to oppose the change in flux that caused it." },
      { term: "Slip rings", definition: "Rings in an a.c. generator that allow the rotating coil to remain in continuous electrical contact with the external circuit, producing an alternating output." },
      { term: "Transformer", definition: "An electrical device that uses mutual electromagnetic induction to change the voltage (and current) of an alternating supply, with the ratio Vp/Vs = Np/Ns." },
      { term: "Step-up transformer", definition: "A transformer in which the secondary coil has more turns than the primary (Ns > Np), so the secondary voltage is higher than the primary voltage." },
      { term: "Step-down transformer", definition: "A transformer in which the secondary coil has fewer turns than the primary (Ns < Np), so the secondary voltage is lower than the primary voltage." },
    ],
  },

  // ─────────────────────────────────────────────────────────────
  // QUICK QUIZ
  // ─────────────────────────────────────────────────────────────
  quiz: {
    mcq: [
      {
        id: "phys-magnetism-mcq-q01",
        question: "Which pair of magnetic poles will repel each other?",
        options: ["N and S", "S and N", "N and N", "N and an unmagnetised steel bar"],
        answerIndex: 2,
        explanation: "Like poles repel; unlike poles attract. N and N are like poles and therefore repel. N–S and S–N are unlike and attract.",
        difficulty: "warmup",
        guideRef: "Magnets, Poles and Magnetic Fields",
      },
      {
        id: "phys-magnetism-mcq-q02",
        question: "A student wraps 200 turns of wire around a soft-iron core and passes 3 A through it. She then doubles the current and doubles the number of turns. By what factor does the electromagnet's strength increase?",
        options: ["2", "4", "6", "8"],
        answerIndex: 1,
        explanation: "Electromagnet strength is proportional to both current and number of turns (their product = the ampere-turns). Doubling each multiplies the product by 2 × 2 = 4.",
        difficulty: "core",
        guideRef: "Induced Magnetism, Permanent vs Temporary Magnets, and Electromagnets",
        hints: [
          "Electromagnet strength ∝ current × number of turns.",
          "Find the new current and new number of turns separately.",
          "Compute the ratio of new ampere-turns to original ampere-turns.",
        ],
      },
      {
        id: "phys-magnetism-mcq-q03",
        question: "A horizontal wire carries a current directed to the east. The magnetic field at the wire points vertically downward. In which direction does the wire experience a force?",
        options: ["North", "South", "Upward", "Downward"],
        answerIndex: 0,
        explanation: "Apply Fleming's Left-Hand Rule: First finger (Field) points down; seCond finger (Current) points east; the thuMb (force/motion) points north.",
        difficulty: "core",
        guideRef: "The Motor Effect and Fleming's Left-Hand Rule",
        hints: [
          "Use Fleming's Left-Hand Rule.",
          "Point your first finger downward (field direction).",
          "Point your second finger to the east (current direction).",
          "Your thumb now points north — that is the force direction.",
        ],
      },
      {
        id: "phys-magnetism-mcq-q04",
        question: "Which change would NOT increase the e.m.f. induced in a generator?",
        options: [
          "Increasing the speed of rotation of the coil",
          "Increasing the number of turns on the coil",
          "Using a stronger magnet",
          "Replacing the slip rings with a split-ring commutator",
        ],
        answerIndex: 3,
        explanation: "Replacing slip rings with a commutator converts the generator to d.c. but does not increase the peak e.m.f. — it merely rectifies the output. The other three changes all give a larger induced e.m.f.: faster rotation or a stronger magnet makes the flux change faster, and extra turns each add to the total.",
        difficulty: "core",
        guideRef: "Electromagnetic Induction and the A.C. Generator",
        hints: [
          "Recall the three factors that increase induced e.m.f.",
          "The question asks what does NOT increase e.m.f.",
          "Consider whether changing the type of ring affects the size or just the shape of the output.",
        ],
      },
      {
        id: "phys-magnetism-mcq-q05",
        question: "A transformer has 500 turns on the primary and 50 turns on the secondary. It is connected to a 240 V a.c. supply. What is the output (secondary) voltage?",
        options: ["2400 V", "24 V", "240 V", "480 V"],
        answerIndex: 1,
        explanation: "Vs = Vp × (Ns/Np) = 240 × (50/500) = 240 × 0.1 = 24 V. This is a step-down transformer (fewer secondary turns).",
        difficulty: "warmup",
        guideRef: "Transformers and the National Grid",
      },
      {
        id: "phys-magnetism-mcq-q06",
        question: "Why is electrical energy transmitted across the National Grid at very high voltages?",
        options: [
          "To increase the electrical resistance of the overhead cables and slow the charge",
          "To reduce the current, thereby reducing the power wasted as heat in the cables",
          "To increase the total electrical power generated above the power station output",
          "Because step-up and step-down transformers can only operate at very high voltages",
        ],
        answerIndex: 1,
        explanation: "Power loss in cables is P = I²R. Transmitting at high voltage (using a step-up transformer near the power station) reduces the current for the same power (P = VI), so the I²R loss is dramatically reduced. The total power available to consumers is unchanged.",
        difficulty: "warmup",
        guideRef: "Transformers and the National Grid",
      },
    ],

    qa: [
      {
        id: "phys-magnetism-qa-q01",
        question: "Extension (beyond 4PH1): A straight wire carries a current of 4.0 A. It lies perpendicular to a magnetic field of flux density 0.25 T. A length of 0.30 m of the wire is inside the field. (a) Calculate the force on the wire. (b) State, with a reason, what happens to the force if the current is doubled and the wire is turned so it is parallel to the field.",
        marks: 4,
        modelAnswer:
          "(a) F = BIL = 0.25 × 4.0 × 0.30 = 0.30 N, directed perpendicular to both field and current (direction given by Fleming's Left-Hand Rule). (b) When the wire is parallel to the field, F = BIL sin 0° = 0 N. The force is zero regardless of the current, because there is no component of current perpendicular to the field.",
        markScheme: [
          "Correct use of F = BIL, or F = 0.25 × 4.0 × 0.30",
          "F = 0.30 N (with unit)",
          "Force is zero when wire is parallel to field / sin θ = 0",
          "Correct reasoning: no perpendicular component / current parallel to field lines gives no force",
        ],
        commonError: "Doubling the current and then simply stating the force doubles — forgetting that the force becomes zero because the wire is now parallel to the field.",
        guideRef: "The Motor Effect and Fleming's Left-Hand Rule",
        difficulty: "core",
        hints: [
          "Write down F = BIL and identify B, I, and L.",
          "Calculate F = 0.25 × 4.0 × 0.30.",
          "For part (b), think about the angle between the wire and the field.",
          "When a wire is parallel to the field, the force is F = BIL sin θ with θ = 0°.",
        ],
        solutions: [
          {
            label: "Direct substitution",
            steps: [
              "F = BIL",
              "F = 0.25 T × 4.0 A × 0.30 m",
              "F = 0.30 N",
              "(b) Wire parallel to field → angle between wire and field = 0°; F = BIL sin 0° = 0 N",
            ],
          },
        ],
      },
      {
        id: "phys-magnetism-qa-q02",
        question: "Describe how a relay uses an electromagnet to allow a small control current to switch a large current in a separate circuit. Include what happens when the control current is switched on and when it is switched off.",
        marks: 4,
        modelAnswer:
          "When a small control current flows through the relay's electromagnet coil, it magnetises the soft-iron core and creates a strong magnetic field. This field attracts the soft-iron armature (a pivoting metal strip), pulling it towards the electromagnet. The movement of the armature closes the contacts in the second (high-current) circuit, allowing the large current to flow. When the control current is switched off, the electromagnet demagnetises (soft iron loses its magnetism), the spring returns the armature to its original position, and the high-current circuit is broken.",
        markScheme: [
          "Control current in coil magnetises the electromagnet / attracts soft-iron armature",
          "Armature is pulled towards the electromagnet / the armature pivots",
          "Contacts in the separate circuit close / high-current circuit is completed",
          "Switched off: the core loses its magnetism / the spring pulls the armature back / the contacts open, so the large current stops",
        ],
        commonError: "Describing the relay as passing the large current through the electromagnet itself — the key point is that the two circuits are electrically isolated.",
        guideRef: "Induced Magnetism, Permanent vs Temporary Magnets, and Electromagnets",
        difficulty: "core",
        hints: [
          "Start by describing what the electromagnet does when the control current flows.",
          "Explain what the armature does — how does it move?",
          "Describe the effect on the second circuit.",
          "State what happens when the control current is removed.",
        ],
      },
      {
        id: "phys-magnetism-qa-q03",
        question: "A power station generates 500 MW at 25 kV. A step-up transformer raises this to 400 kV for transmission along cables of total resistance 4.0 Ω. (a) Calculate the current in the transmission cables. (b) Calculate the power wasted in the cables. (c) Suggest why it would not be practical to transmit the power at 25 kV instead.",
        marks: 6,
        modelAnswer:
          "(a) I = P/V = 500 × 10⁶ / 400 × 10³ = 1250 A.\n(b) P_loss = I²R = 1250² × 4.0 = 1 562 500 × 4.0 = 6.25 × 10⁶ W = 6.25 MW.\n(c) At 25 kV: I = 500 × 10⁶ / 25 × 10³ = 20 000 A; P_loss = 20 000² × 4.0 = 1.6 × 10⁹ W = 1600 MW. This is more than 3 times the power being generated — the losses would far exceed the power available and would require impossibly thick cables.",
        markScheme: [
          "I = P/V, or I = 500×10⁶ / 400×10³",
          "I = 1250 A (with unit)",
          "P_loss = I²R, or P_loss = 1250² × 4.0",
          "P_loss = 6.25 MW / 6 250 000 W (allow 6.3 MW)",
          "At 25 kV the current would be much larger / 16 times as big / 20 000 A",
          "Power loss would be enormous / exceed the generated power / cables would overheat — not practical",
        ],
        commonError: "Using P = VI to calculate cable power loss instead of P = I²R — V here is the voltage drop across the cables (not the transmission voltage).",
        guideRef: "Transformers and the National Grid",
        difficulty: "challenge",
        hints: [
          "Use I = P/V to find the transmission current at 400 kV.",
          "Use P_loss = I²R (not P = VI) for cable losses — R is the cable resistance.",
          "For part (c), recalculate the current if the same 500 MW were sent at 25 kV instead.",
          "Compare the resulting I²R loss to 500 MW to show it is impractical.",
        ],
        solutions: [
          {
            label: "Step-by-step calculation",
            steps: [
              "(a) I = P / V = 500 × 10⁶ W / 400 × 10³ V = 1250 A",
              "(b) P_loss = I² × R = (1250)² × 4.0 = 1 562 500 × 4 = 6 250 000 W = 6.25 MW",
              "(c) At 25 kV: I = 500×10⁶ / 25×10³ = 20 000 A",
              "P_loss = (20 000)² × 4.0 = 1.6 × 10⁹ W = 1600 MW",
              "1600 MW is more than 3 times the 500 MW generated — entirely impractical; cables would melt",
            ],
          },
        ],
        strategy: "Always use P = I²R for cable power loss, never P = VI (unless you know the exact voltage drop across the cable).",
      },
    ],
  },

  // ─────────────────────────────────────────────────────────────
  // QUESTION BANK
  // ─────────────────────────────────────────────────────────────
  questionBank: {
    mcqPapers: [
      {
        id: "phys-magnetism-bankmcq-1",
        title: "Question Bank — MCQ Paper 1",
        description: "Permanent magnets, magnetic materials, fields and induced magnetism.",
        questions: [
          {
            id: "phys-magnetism-bm1-01",
            question: "Which list contains only magnetic materials?",
            options: [
              "Iron, copper, cobalt",
              "Iron, steel, nickel",
              "Aluminium, nickel, cobalt",
              "Steel, brass, iron",
            ],
            answerIndex: 1,
            explanation: "The magnetic materials at IGCSE are iron, steel, nickel and cobalt. Copper, aluminium and brass are all non-magnetic, so only the list iron, steel, nickel contains magnetic materials throughout.",
            difficulty: "warmup",
            guideRef: "Magnets, Poles and Magnetic Fields",
          },
          {
            id: "phys-magnetism-bm1-02",
            question: "Two magnets are arranged so that a north pole faces a north pole. What do they do?",
            options: ["Repel", "Attract", "Neither attract nor repel", "Attract only if iron is between them"],
            answerIndex: 0,
            explanation: "Like poles repel. Two north poles facing each other are like poles, so they repel one another.",
            difficulty: "warmup",
            guideRef: "Magnets, Poles and Magnetic Fields",
          },
          {
            id: "phys-magnetism-bm1-03",
            question: "Which statement about magnetic field lines is correct?",
            options: [
              "They run from S to N outside the magnet",
              "They can cross one another where the field is strong",
              "They run from N to S outside the magnet and never cross",
              "They are closest together where the field is weakest",
            ],
            answerIndex: 2,
            explanation: "Outside a magnet, field lines run from N to S. They never cross (the field has a single direction at each point) and they are closest together where the field is strongest.",
            difficulty: "warmup",
            guideRef: "Magnets, Poles and Magnetic Fields",
          },
          {
            id: "phys-magnetism-bm1-04",
            question: "An unmagnetised steel bar is stroked repeatedly in one direction with the N pole of a magnet, then the magnet is removed. What is the result?",
            options: [
              "The steel keeps no magnetism because the magnet was removed",
              "The steel becomes a temporary magnet that loses its magnetism instantly",
              "The steel becomes a permanent magnet and retains its magnetism",
              "The steel is now non-magnetic",
            ],
            answerIndex: 2,
            explanation: "Steel is a magnetically hard material. Stroking aligns its domains, and because steel has high coercivity it retains the magnetism after the magnet is removed — it becomes a permanent magnet.",
            difficulty: "core",
            guideRef: "Induced Magnetism, Permanent vs Temporary Magnets, and Electromagnets",
            hints: [
              "Distinguish magnetically hard (steel) from soft (iron) materials.",
              "Which one keeps its magnetism after the magnetising field is removed?",
              "Steel is hard → high coercivity → permanent magnet.",
            ],
          },
          {
            id: "phys-magnetism-bm1-05",
            question: "A piece of soft iron is brought near a magnet and becomes magnetised. The end nearest the magnet's S pole becomes which pole, and what happens when the magnet is taken far away?",
            options: [
              "An N pole; the iron keeps its magnetism",
              "An S pole; the iron keeps its magnetism",
              "An N pole; the iron loses almost all its magnetism",
              "An S pole; the iron loses almost all its magnetism",
            ],
            answerIndex: 2,
            explanation: "By induced magnetism the nearest end becomes the opposite pole, so next to an S pole it becomes an N pole (unlike poles attract). Soft iron is magnetically soft, so it loses almost all of its induced magnetism once the external field is removed.",
            difficulty: "core",
            guideRef: "Induced Magnetism, Permanent vs Temporary Magnets, and Electromagnets",
            hints: [
              "Induced magnetism: the near end becomes the opposite (unlike) pole.",
              "Opposite an S pole, the induced pole is N.",
              "Soft iron has low coercivity → loses magnetism when the field is removed.",
            ],
          },
          {
            id: "phys-magnetism-bm1-06",
            question: "Two bar magnets are placed end to end with a small gap, N pole facing S pole. Which best describes the field in the gap between them?",
            options: [
              "Zero everywhere because the N and S poles cancel to form a neutral point",
              "Roughly uniform: parallel, evenly-spaced lines from the N pole to the S pole",
              "Strongly repelling field lines that curve sharply outwards away from the gap",
              "Concentric circular field lines looping around the middle of the narrow gap",
            ],
            answerIndex: 1,
            explanation: "Between unlike poles (N facing S), field lines run straight across the gap from N to S, evenly spaced and parallel — a nearly uniform field. (Bowing-out lines and a neutral point occur between like poles.)",
            difficulty: "core",
            guideRef: "Magnets, Poles and Magnetic Fields",
            hints: [
              "Recall the difference between the field between unlike poles and between like poles.",
              "Unlike poles: lines go straight across; like poles: lines bow out with a neutral point.",
              "N facing S → unlike poles → uniform field.",
            ],
          },
          {
            id: "phys-magnetism-bm1-07",
            question: "A plotting compass is used to map the field of a bar magnet. The compass needle's north end points along the field. Where the field is strongest, the compass...",
            options: [
              "responds most weakly and turns slowly",
              "spins continuously",
              "always points to the Earth's geographic north",
              "aligns most strongly and definitely with the field direction",
            ],
            answerIndex: 3,
            explanation: "Where the magnet's field is strongest (field lines closest together, near the poles), it dominates over the weak Earth field, so the compass aligns strongly and definitely along the magnet's field direction.",
            difficulty: "core",
            guideRef: "Magnets, Poles and Magnetic Fields",
            hints: [
              "The compass needle aligns with the resultant magnetic field.",
              "Near the poles the magnet's field is much stronger than the Earth's.",
              "Stronger field → more definite alignment.",
            ],
          },
          {
            id: "phys-magnetism-bm1-08",
            question: "The Earth behaves as if it contains a bar magnet. A freely-suspended compass needle's north pole points towards the Earth's geographic North. This means that, magnetically, the Earth's geographic North acts as a:",
            options: ["magnetic north pole", "magnetic south pole", "neutral point", "non-magnetic region"],
            answerIndex: 1,
            explanation: "A compass needle's north end is attracted towards the Earth's geographic North, so by 'unlike poles attract' the Earth's geographic North must be a magnetic south pole.",
            difficulty: "challenge",
            guideRef: "Magnets, Poles and Magnetic Fields",
            hints: [
              "Use 'unlike poles attract'.",
              "The compass NORTH end is attracted to geographic North.",
              "For attraction, geographic North must be the opposite pole — a magnetic south.",
            ],
          },
          {
            id: "phys-magnetism-bm1-09",
            question: "Why is steel, not soft iron, used to make a permanent magnet, while soft iron, not steel, is used for an electromagnet core?",
            options: [
              "Steel is cheaper to cast into bar shapes, while soft iron is much stronger structurally under heavy loads",
              "Steel retains magnetism (magnetically hard); soft iron magnetises and demagnetises easily (magnetically soft)",
              "Steel is weakly non-magnetic so its field stays steady, whereas soft iron is permanently strongly magnetic",
              "Soft iron keeps its magnetism permanently once magnetised, whereas steel loses its magnetism immediately",
            ],
            answerIndex: 1,
            explanation: "A permanent magnet must keep its magnetism, so it uses a magnetically hard material (steel). An electromagnet core must switch on and off, so it uses a magnetically soft material (soft iron) that magnetises strongly when current flows and demagnetises when it stops.",
            difficulty: "challenge",
            guideRef: "Induced Magnetism, Permanent vs Temporary Magnets, and Electromagnets",
            hints: [
              "Match the property to the job: 'keep magnetism' vs 'switchable magnetism'.",
              "Hard (steel) = retains; soft (iron) = easily magnetised and demagnetised.",
              "Permanent magnet wants retention; electromagnet core wants switchability.",
            ],
          },
          {
            id: "phys-magnetism-bm1-10",
            question: "A magnet is repeatedly cut into smaller and smaller pieces. What is true of each tiny piece?",
            options: [
              "Eventually a single isolated north pole is obtained",
              "Each piece is a complete magnet with its own N and S pole",
              "The pieces become non-magnetic once small enough",
              "Half the pieces are N poles and half are S poles",
            ],
            answerIndex: 1,
            explanation: "Magnetic poles always occur in N–S pairs. Cutting a magnet never isolates a single pole — every piece, however small, is a complete magnet with both a north and a south pole.",
            difficulty: "warmup",
            guideRef: "Magnets, Poles and Magnetic Fields",
          },
        ],
      },
      {
        id: "phys-magnetism-bankmcq-2",
        title: "Question Bank — MCQ Paper 2",
        description: "The magnetic effect of a current, solenoids and electromagnet uses.",
        questions: [
          {
            id: "phys-magnetism-bm2-01",
            question: "A current flows through a long straight vertical wire. The magnetic field lines around the wire are:",
            options: [
              "straight lines pointing along the wire",
              "concentric circles in planes at right angles to the wire",
              "radial lines pointing outward from the wire",
              "loops shaped like a bar magnet's field",
            ],
            answerIndex: 1,
            explanation: "The field around a straight current-carrying wire forms concentric circles centred on the wire, lying in planes perpendicular to it. The lines are closer together near the wire (stronger field).",
            difficulty: "warmup",
            guideRef: "Induced Magnetism, Permanent vs Temporary Magnets, and Electromagnets",
          },
          {
            id: "phys-magnetism-bm2-02",
            question: "A current flows vertically upward through a straight wire. Using the right-hand grip rule (thumb points along the conventional current), the field lines circle the wire in which sense when viewed from above?",
            options: ["Clockwise", "Anticlockwise", "There is no field", "Up and down along the wire"],
            answerIndex: 1,
            explanation: "Grip the wire with the right hand, thumb pointing up (current direction); the fingers curl anticlockwise when viewed from above. So the field circulates anticlockwise as seen from the top.",
            difficulty: "core",
            guideRef: "Induced Magnetism, Permanent vs Temporary Magnets, and Electromagnets",
            hints: [
              "Use the right-hand grip rule: thumb = conventional current direction.",
              "Current is upward, so thumb points up.",
              "Curl your fingers — viewed from above (looking down the thumb tip) they go anticlockwise.",
            ],
          },
          {
            id: "phys-magnetism-bm2-03",
            question: "Which of these increases the strength of the magnetic field produced by a solenoid?",
            options: [
              "Reducing the current in the coil",
              "Removing the soft-iron core",
              "Increasing the number of turns per unit length",
              "Reversing the current direction",
            ],
            answerIndex: 2,
            explanation: "Solenoid field strength increases with more current, more turns (turns per unit length), or by adding a soft-iron core. Reversing the current only swaps the N and S ends; it does not change the field strength.",
            difficulty: "warmup",
            guideRef: "Induced Magnetism, Permanent vs Temporary Magnets, and Electromagnets",
          },
          {
            id: "phys-magnetism-bm2-04",
            question: "Looking at one end of a solenoid, the conventional current flows anticlockwise around the coil. Which pole faces you at that end?",
            options: ["North pole", "South pole", "It depends on the core material", "No pole forms at the ends"],
            answerIndex: 0,
            explanation: "Using the end rule: if the current appears to flow anticlockwise when you look at that end, the letter 'N' can be traced (aNticlockwise = North), so that end is a north pole. (Clockwise = South.)",
            difficulty: "core",
            guideRef: "Induced Magnetism, Permanent vs Temporary Magnets, and Electromagnets",
            hints: [
              "Use the end rule for a solenoid.",
              "Anticlockwise current (as you look at the end) → traces an N.",
              "Clockwise → S. Here it is anticlockwise.",
            ],
          },
          {
            id: "phys-magnetism-bm2-05",
            question: "In a relay, the purpose of the electromagnet is to:",
            options: [
              "carry the large load current directly through its own coil windings",
              "step up the voltage of the low-voltage control circuit by induction",
              "use a small control current to switch a separate, larger-current circuit",
              "convert the direct-current battery supply into an alternating current",
            ],
            answerIndex: 2,
            explanation: "A relay lets a small control current energise an electromagnet, which moves an armature to close (or open) the contacts of a separate, electrically isolated high-current circuit. This provides isolation and lets a weak signal switch a powerful load.",
            difficulty: "core",
            guideRef: "Induced Magnetism, Permanent vs Temporary Magnets, and Electromagnets",
            hints: [
              "Think about why a relay has two separate circuits.",
              "The control circuit current is small; the switched circuit current is large.",
              "The electromagnet links them magnetically, keeping them electrically isolated.",
            ],
          },
          {
            id: "phys-magnetism-bm2-06",
            question: "A scrapyard crane uses an electromagnet rather than a permanent magnet to lift iron and steel scrap. The main advantage is that:",
            options: [
              "the electromagnet is lighter than a permanent magnet",
              "switching off the current releases the load instantly",
              "the electromagnet can lift non-magnetic metals such as copper",
              "the electromagnet works without any electrical supply",
            ],
            answerIndex: 1,
            explanation: "The key advantage of an electromagnet for a lifting crane is control: switching the current on lifts the scrap and switching it off drops it. A permanent magnet could pick up the load but could not release it on demand. (It still only lifts magnetic metals.)",
            difficulty: "warmup",
            guideRef: "Induced Magnetism, Permanent vs Temporary Magnets, and Electromagnets",
          },
          {
            id: "phys-magnetism-bm2-07",
            question: "A magnetic circuit breaker switches off a circuit when the current becomes too large. How does the electromagnet achieve this?",
            options: [
              "A large current strengthens the electromagnet enough to pull a soft-iron bolt and trip the switch open",
              "A large current overheats and melts a thin wire inside the electromagnet coil, permanently breaking it",
              "The electromagnet stores excess electrical charge in its iron core until it overflows to the earth wire",
              "The electromagnet acts as a step-down transformer to lower the dangerous current back to a safe level",
            ],
            answerIndex: 0,
            explanation: "In a magnetic circuit breaker, the operating current flows through the electromagnet coil. If the current rises too high, the electromagnet becomes strong enough to attract a soft-iron catch/bolt, which releases a spring-loaded switch and breaks the circuit. It can be reset, unlike a fuse.",
            difficulty: "core",
            guideRef: "Induced Magnetism, Permanent vs Temporary Magnets, and Electromagnets",
            hints: [
              "The dangerous current itself flows through the electromagnet.",
              "Larger current → stronger electromagnet.",
              "A strong enough pull releases a catch that opens the switch.",
            ],
          },
          {
            id: "phys-magnetism-bm2-08",
            question: "Two long parallel wires carry current in the SAME direction. What happens to them, and why (in terms of their magnetic fields)?",
            options: [
              "They repel, because the magnetic fields add together in the region between the wires, pushing them apart",
              "They neither attract nor repel, because magnetic forces only act between wires carrying opposite currents",
              "They attract only if one current is larger than the other; equal currents produce zero net force",
              "They attract, because the field in the region between them is weakened/cancelled, leaving a net inward force",
            ],
            answerIndex: 3,
            explanation: "For currents in the same direction, the circular fields point in opposite senses in the region between the wires, partly cancelling there and reinforcing outside; the wires are pushed together (attract). Each wire sits in the other's field and experiences a motor-effect force directed towards the other.",
            difficulty: "challenge",
            guideRef: "Induced Magnetism, Permanent vs Temporary Magnets, and Electromagnets",
            hints: [
              "Sketch the circular field of each wire (right-hand grip rule).",
              "Look at the region between the wires — do the two fields add or cancel there?",
              "Each wire experiences a force (motor effect) in the other's field; same-direction currents attract.",
            ],
          },
          {
            id: "phys-magnetism-bm2-09",
            question: "The field pattern of a current-carrying solenoid most closely resembles the field of:",
            options: ["a bar magnet", "a single straight wire", "a horseshoe magnet's gap", "two like poles"],
            answerIndex: 0,
            explanation: "Outside the solenoid the field is that of a bar magnet — emerging from one end (N) and entering the other (S). Inside, the field is strong and nearly uniform, running along the axis.",
            difficulty: "warmup",
            guideRef: "Induced Magnetism, Permanent vs Temporary Magnets, and Electromagnets",
          },
          {
            id: "phys-magnetism-bm2-10",
            question: "An electromagnet is made from a coil of 100 turns carrying 2.0 A. To roughly double its magnetic field strength using the SAME wire and supply current, the best single change is to:",
            options: [
              "halve the number of turns to 50",
              "wind 200 turns instead of 100 over the same core",
              "reverse the current direction",
              "remove the soft-iron core",
            ],
            answerIndex: 1,
            explanation: "Field strength depends on the ampere-turns (current × turns). With the current fixed at 2.0 A, doubling the turns to 200 roughly doubles the ampere-turns and hence the field. Halving the turns would halve it; reversing the current only swaps the poles; removing the core would greatly weaken the field. So winding 200 turns is the right change.",
            difficulty: "challenge",
            guideRef: "Induced Magnetism, Permanent vs Temporary Magnets, and Electromagnets",
            hints: [
              "Field strength ∝ current × number of turns (ampere-turns).",
              "The current is fixed, so change the turns.",
              "Doubling turns roughly doubles the field; check why the other options fail.",
            ],
          },
        ],
      },
      {
        id: "phys-magnetism-bankmcq-3",
        title: "Question Bank — MCQ Paper 3",
        description: "The motor effect, Fleming's left-hand rule and the d.c. motor.",
        questions: [
          {
            id: "phys-magnetism-bm3-01",
            question: "A current-carrying wire lies between the poles of a magnet. It experiences a force because:",
            options: [
              "the wire is heated by the current",
              "the magnetic field of the current interacts with the field of the magnet",
              "the wire becomes permanently magnetised",
              "the current charges the wire electrostatically",
            ],
            answerIndex: 1,
            explanation: "This is the motor effect. The wire's own circular magnetic field interacts with the external field of the magnet; the two fields combine to give a resultant field that pushes the wire from the stronger-field side towards the weaker-field side.",
            difficulty: "warmup",
            guideRef: "The Motor Effect and Fleming's Left-Hand Rule",
          },
          {
            id: "phys-magnetism-bm3-02",
            question: "In Fleming's Left-Hand Rule, the first finger, second finger and thumb represent, in order:",
            options: [
              "Field, Current, Motion (force)",
              "Force, Current, Field",
              "Current, Field, Motion",
              "Field, Motion, Current",
            ],
            answerIndex: 0,
            explanation: "First finger = Field, seCond finger = Current, thuMb = Motion (force). The three are held mutually perpendicular.",
            difficulty: "warmup",
            guideRef: "The Motor Effect and Fleming's Left-Hand Rule",
          },
          {
            id: "phys-magnetism-bm3-03",
            question: "A horizontal wire carries current from south to north. The magnetic field points vertically downward at the wire. In which direction is the force on the wire?",
            options: ["East", "West", "Upward", "Downward"],
            answerIndex: 1,
            explanation: "Fleming's Left-Hand Rule: first finger (Field) points down; second finger (Current) points north; the thumb (force) then points west.",
            difficulty: "core",
            guideRef: "The Motor Effect and Fleming's Left-Hand Rule",
            hints: [
              "Use Fleming's Left-Hand Rule with field down and current pointing north.",
              "Point first finger down, second finger north.",
              "Your thumb then points to the west.",
            ],
          },
          {
            id: "phys-magnetism-bm3-04",
            question: "How does a moving-coil loudspeaker use an alternating current to produce a sound wave?",
            options: [
              "The alternating current makes the coil experience a continuously reversing magnetic force, vibrating the attached cone to compress and rarefy the air",
              "The alternating current repeatedly heats and cools the paper cone so that thermal expansion pushes the surrounding air",
              "The alternating current induces permanent magnetic poles in the paper cone, causing it to stick to the cylindrical magnet",
              "The alternating current spins the paper cone continuously like a d.c. motor using a split-ring commutator",
            ],
            answerIndex: 0,
            explanation: "In a moving-coil loudspeaker, the coil sits in the radial field of a permanent magnet. As the alternating current reverses direction, the motor-effect force on the coil reverses direction at the same frequency, driving the attached paper cone back and forth to create sound waves (compressions and rarefactions) in the air.",
            difficulty: "core",
            guideRef: "The Motor Effect and Fleming's Left-Hand Rule",
            hints: [
              "Think about what happens to the motor-effect force when the current alternates direction.",
              "The vibrating coil is attached directly to the speaker cone.",
              "A vibrating cone pushes air molecules back and forth to produce a sound wave.",
            ],
          },
          {
            id: "phys-magnetism-bm3-05",
            question: "A current-carrying conductor is placed parallel to a magnetic field. What is the force on it?",
            options: [
              "Maximum, because the entire length of current aligns with the field lines",
              "Half the maximum force, because only one side of the wire cuts the field",
              "Zero, because there is no component of current perpendicular to the field",
              "Equal to the maximum motor-effect force regardless of the angle to the field",
            ],
            answerIndex: 2,
            explanation: "The motor-effect force is greatest when the current flows perpendicular (at 90°) to the magnetic field lines and falls to zero when the conductor lies parallel (at 0°) to the field lines, because there is no component of current perpendicular to the field.",
            difficulty: "core",
            guideRef: "The Motor Effect and Fleming's Left-Hand Rule",
            hints: [
              "Recall the orientation that gives maximum motor-effect force versus zero force.",
              "A force only acts when current crosses the magnetic field lines.",
              "Parallel to the field lines → zero motor-effect force.",
            ],
          },
          {
            id: "phys-magnetism-bm3-06",
            question: "Which change would NOT increase the force on a current-carrying conductor in a magnetic field?",
            options: [
              "Increasing the current",
              "Using a stronger magnet",
              "Increasing the length of conductor in the field",
              "Reversing the current direction",
            ],
            answerIndex: 3,
            explanation: "Increasing the current, using a stronger magnetic field, or putting a greater length of conductor in the field all increase the size of the motor-effect force. Reversing the current only reverses the direction of the force; its size is unchanged.",
            difficulty: "core",
            guideRef: "The Motor Effect and Fleming's Left-Hand Rule",
            hints: [
              "Recall the factors that increase the size of the motor-effect force.",
              "Three of the options make the magnetic interaction stronger.",
              "Reversing current changes direction, not size.",
            ],
          },
          {
            id: "phys-magnetism-bm3-07",
            question: "What is the purpose of the split-ring commutator in a d.c. motor?",
            options: [
              "To step up the supply voltage applied across the coil so the motor produces more torque",
              "To rectify alternating current from the mains supply into direct current for the brushes",
              "To hold the rotating coil stationary whenever it passes through the vertical position",
              "To reverse the current in the coil every half-turn so rotation continues in one direction",
            ],
            answerIndex: 3,
            explanation: "The split-ring commutator reverses the direction of current in the coil every half-turn, just as the coil passes the vertical (dead-centre) position, so the torque always acts in the same rotational sense and the coil keeps spinning one way.",
            difficulty: "warmup",
            guideRef: "The Motor Effect and Fleming's Left-Hand Rule",
          },
          {
            id: "phys-magnetism-bm3-08",
            question: "In a d.c. motor, when is the turning effect (torque) on the rectangular coil at its MAXIMUM?",
            options: [
              "When the plane of the coil is parallel to the magnetic field",
              "When the plane of the coil is perpendicular to the magnetic field",
              "Only at the instant the commutator switches",
              "Torque is constant throughout the rotation",
            ],
            answerIndex: 0,
            explanation: "Torque is greatest when the forces on the two sides act at the greatest perpendicular distance — this happens when the plane of the coil is parallel to the field (the two sides are then moving straight across the field lines). When the plane is perpendicular to the field (dead-centre), the torque is zero.",
            difficulty: "challenge",
            guideRef: "The Motor Effect and Fleming's Left-Hand Rule",
            hints: [
              "Torque = force × perpendicular distance.",
              "Consider when the two forces act as a couple turning the coil most effectively.",
              "Plane of coil parallel to field → maximum torque; perpendicular → zero (dead-centre).",
            ],
          },
          {
            id: "phys-magnetism-bm3-09",
            question: "A simple d.c. motor spins too slowly. Which single change would NOT help it spin faster?",
            options: [
              "Winding more turns of insulated wire onto the armature coil",
              "Using stronger magnets to produce a stronger magnetic field",
              "Increasing the electric current supplied through the coil",
              "Replacing the split-ring commutator with two slip rings",
            ],
            answerIndex: 3,
            explanation: "More turns, a stronger magnetic field, and a larger current all increase the force on each side of the coil and therefore increase the turning effect. Replacing the split-ring commutator with slip rings stops continuous one-way d.c. rotation — the coil would oscillate back and forth instead of spinning faster.",
            difficulty: "core",
            guideRef: "The Motor Effect and Fleming's Left-Hand Rule",
            hints: [
              "Three options increase the turning effect on the coil.",
              "The split-ring commutator is essential for continuous one-way rotation on d.c.",
              "Slip rings would break continuous rotation, not speed it up.",
            ],
          },
          {
            id: "phys-magnetism-bm3-10",
            question: "A vertical straight wire carries conventional current straight upward through a uniform horizontal magnetic field pointing due east. Using Fleming's Left-Hand Rule, what is the direction of the force on the wire?",
            options: ["Due south", "Due north", "Due west", "Vertically downward"],
            answerIndex: 1,
            explanation: "Applying Fleming's Left-Hand Rule: point the First finger (Field) due east and the seCond finger (Current) straight upward; the thuMb (Motion/force) points due north. Using the right hand or reversing the current gives the opposite direction (due south).",
            difficulty: "challenge",
            guideRef: "The Motor Effect and Fleming's Left-Hand Rule",
            hints: [
              "Use your LEFT hand: First finger = Field (east), seCond finger = Current (upward).",
              "Hold all three fingers mutually perpendicular and face north so east is to your right.",
              "With index finger pointing right and middle finger pointing up, your thumb points away from you (due north).",
            ],
          },
        ],
      },
      {
        id: "phys-magnetism-bankmcq-4",
        title: "Question Bank — MCQ Paper 4",
        description: "Electromagnetic induction, the a.c. generator and transformers.",
        questions: [
          {
            id: "phys-magnetism-bm4-01",
            question: "An e.m.f. is induced in a coil when:",
            options: [
              "the magnetic flux through it changes",
              "a steady current flows through it",
              "it is at rest in a constant magnetic field",
              "it is made from a magnetic material",
            ],
            answerIndex: 0,
            explanation: "Electromagnetic induction produces an e.m.f. only when the magnetic flux through the coil changes — for example by relative motion of a magnet, or by a changing current in a nearby coil. A steady flux induces nothing.",
            difficulty: "warmup",
            guideRef: "Electromagnetic Induction and the A.C. Generator",
          },
          {
            id: "phys-magnetism-bm4-02",
            question: "A magnet is held stationary inside a coil connected to a sensitive ammeter. The ammeter reads:",
            options: ["a large steady current", "a small steady current", "zero", "an alternating current"],
            answerIndex: 2,
            explanation: "With the magnet stationary, the flux through the coil is constant — there is no change in flux, so no e.m.f. is induced and the ammeter reads zero.",
            difficulty: "warmup",
            guideRef: "Electromagnetic Induction and the A.C. Generator",
          },
          {
            id: "phys-magnetism-bm4-03",
            question: "Which change would NOT increase the e.m.f. induced when a magnet is moved into a coil?",
            options: [
              "Moving the magnet faster",
              "Using a stronger magnet",
              "Using a coil with more turns",
              "Pausing the magnet halfway in",
            ],
            answerIndex: 3,
            explanation: "Faster movement or a stronger magnet makes the flux change faster, and extra turns each add to the total, so all three increase the induced e.m.f. Pausing the magnet stops the flux changing, so the e.m.f. falls to zero.",
            difficulty: "core",
            guideRef: "Electromagnetic Induction and the A.C. Generator",
            hints: [
              "Induced e.m.f. depends on the rate of change of flux and the number of turns.",
              "Faster, stronger, more turns → larger e.m.f.",
              "Pausing means no flux change → no e.m.f.",
            ],
          },
          {
            id: "phys-magnetism-bm4-04",
            question: "Extension (beyond 4PH1): By Lenz's law, the direction of an induced current is always such that it:",
            options: [
              "reinforces the change in flux that caused it",
              "is at right angles to the magnetic field",
              "opposes the change in flux that caused it",
              "increases steadily with time",
            ],
            answerIndex: 2,
            explanation: "Lenz's law states the induced current opposes the change producing it (a consequence of conservation of energy). If it reinforced the change, energy would be created from nothing.",
            difficulty: "core",
            guideRef: "Electromagnetic Induction and the A.C. Generator",
            hints: [
              "Lenz's law is a statement of energy conservation.",
              "If the current reinforced the change, energy would appear from nowhere.",
              "So the induced current opposes the change.",
            ],
          },
          {
            id: "phys-magnetism-bm4-05",
            question: "In an a.c. generator, the induced e.m.f. is at its MAXIMUM when the coil is:",
            options: [
              "horizontal, with its plane parallel to the field, sides cutting field lines fastest",
              "vertical, with its plane perpendicular to the field, enclosing the maximum flux",
              "held momentarily at rest inside the strongest central region of the magnetic field",
              "rotated until the coil sides move parallel to the magnetic field lines at each edge",
            ],
            answerIndex: 0,
            explanation: "The e.m.f. is greatest when the coil sides cut the field lines at the fastest rate — this happens when the plane of the coil is parallel to the field (the sides moving perpendicular to the field). When the plane is perpendicular to the field, the sides move parallel to the lines and the e.m.f. is momentarily zero.",
            difficulty: "challenge",
            guideRef: "Electromagnetic Induction and the A.C. Generator",
            hints: [
              "e.m.f. depends on the rate at which the coil sides cut field lines.",
              "Maximum rate of cutting → maximum e.m.f.",
              "Plane parallel to field → sides cut lines fastest → maximum e.m.f.",
            ],
          },
          {
            id: "phys-magnetism-bm4-06",
            question: "An a.c. generator uses slip rings rather than a split-ring commutator because slip rings:",
            options: [
              "reverse the coil connections to the external circuit every half-turn so the output stays d.c.",
              "act like a built-in step-up transformer that increases the peak output voltage from the coil",
              "reduce friction at the brushes and are only needed when the generator rotates very quickly",
              "keep each end of the coil permanently connected to the same output terminal, so the output alternates",
            ],
            answerIndex: 3,
            explanation: "Slip rings keep each end of the coil connected to the same external terminal throughout the rotation, so the naturally alternating e.m.f. is delivered to the circuit as a.c. (A commutator would swap the connections each half-turn, rectifying the output.)",
            difficulty: "core",
            guideRef: "Electromagnetic Induction and the A.C. Generator",
            hints: [
              "Compare slip rings (generator) with the commutator (motor).",
              "Slip rings = continuous rings → connections never swap.",
              "Unswapped connections deliver the alternating e.m.f. as a.c.",
            ],
          },
          {
            id: "phys-magnetism-bm4-07",
            question: "A transformer has 800 primary turns and 200 secondary turns. The primary voltage is 240 V. What is the secondary voltage?",
            options: ["60 V", "120 V", "480 V", "960 V"],
            answerIndex: 0,
            explanation: "Vs = Vp × (Ns/Np) = 240 × (200/800) = 240 × 0.25 = 60 V. This is a step-down transformer (fewer secondary turns).",
            difficulty: "warmup",
            guideRef: "Transformers and the National Grid",
          },
          {
            id: "phys-magnetism-bm4-08",
            question: "Why must a transformer be supplied with alternating current, not direct current?",
            options: [
              "Direct current would immediately melt the laminated iron core before any current reached the load",
              "Direct current is completely blocked by the insulated copper windings and cannot flow in a coil",
              "Only a.c. produces a continually changing flux in the core to induce an e.m.f. in the secondary",
              "Alternating current always supplies a higher input voltage than any direct-current power source",
            ],
            answerIndex: 2,
            explanation: "Induction needs a changing flux. Alternating current produces a continually changing magnetic flux in the core, which induces a continually changing e.m.f. in the secondary. A steady d.c. gives constant flux and so no induced secondary e.m.f.",
            difficulty: "core",
            guideRef: "Transformers and the National Grid",
            hints: [
              "Induction requires a CHANGING flux.",
              "a.c. continually changes; steady d.c. does not.",
              "Constant flux → no induced e.m.f. in the secondary.",
            ],
          },
          {
            id: "phys-magnetism-bm4-09",
            question: "An ideal transformer steps 240 V up to 1200 V. The primary current is 5.0 A. What is the secondary current?",
            options: ["0.20 A", "1.0 A", "5.0 A", "25 A"],
            answerIndex: 1,
            explanation: "For an ideal transformer VpIp = VsIs, so Is = VpIp/Vs = (240 × 5.0)/1200 = 1200/1200 = 1.0 A. The voltage stepped up ×5, so the current stepped down ×5 (5.0 A → 1.0 A) — on the high-voltage side the current is smaller, not larger.",
            difficulty: "challenge",
            guideRef: "Transformers and the National Grid",
            hints: [
              "Use VpIp = VsIs.",
              "Rearrange: Is = (Vp × Ip) / Vs.",
              "Is = (240 × 5.0)/1200 = 1.0 A; the stepped-up side carries the smaller current.",
            ],
          },
          {
            id: "phys-magnetism-bm4-10",
            question: "Electricity is transmitted across the country at very high voltage mainly because, for a fixed power, high voltage gives:",
            options: [
              "a higher current and so less heating in the cables",
              "a lower current and so much less power wasted as heat (P = I²R) in the cables",
              "a stronger magnetic field around the cables",
              "thicker cables that carry more power",
            ],
            answerIndex: 1,
            explanation: "For fixed power P = VI, raising V lowers I. Cable heating loss is P_loss = I²R, so a small current means far less wasted power. The voltage is stepped up for transmission and stepped down again before use.",
            difficulty: "core",
            guideRef: "Transformers and the National Grid",
            hints: [
              "For fixed power, P = VI links voltage and current.",
              "High V → low I.",
              "Cable loss is I²R, so low I gives much smaller loss.",
            ],
          },
        ],
      },
    ],
    qaPapers: [
      {
        id: "phys-magnetism-bankqa-1",
        title: "Question Bank — Structured Paper 1",
        description: "Magnets, magnetic materials, fields and induced magnetism.",
        questions: [
          {
            id: "phys-magnetism-bq1-01",
            question: "State the basic law of magnetic poles, and use it to explain what happens when the north pole of one bar magnet is brought close to the south pole of another.",
            marks: 3,
            modelAnswer:
              "The law of magnetic poles is: like poles repel and unlike poles attract. A north pole and a south pole are unlike poles, so they attract each other — the two magnets are pulled together.",
            markScheme: [
              "Like poles repel / unlike poles attract",
              "North and south are unlike poles",
              "They attract / are pulled together",
            ],
            commonError: "Writing 'opposite poles repel' — it is opposite (unlike) poles that attract.",
            guideRef: "Magnets, Poles and Magnetic Fields",
            difficulty: "warmup",
          },
          {
            id: "phys-magnetism-bq1-02",
            question: "Describe how you would use a plotting compass to find the shape and direction of the magnetic field around a bar magnet placed on paper. State two features of the field lines you would draw.",
            marks: 5,
            modelAnswer:
              "Place the bar magnet on a sheet of paper and draw round it. Put a plotting compass near one pole and mark a dot at each end of the needle. Move the compass so the tail end sits on the previous dot, and mark the new tip; repeat across the paper. Join the dots with a smooth line and add an arrowhead showing the direction the compass north pointed (from N to S outside the magnet). Repeat starting from different points to build up the pattern. Two features: the lines run from the north pole to the south pole outside the magnet (they have a definite direction); the lines are closer together where the field is stronger (near the poles) and never cross.",
            markScheme: [
              "Place compass near the magnet and mark the needle ends with dots",
              "Move compass so its tail is on the previous dot; repeat to trace a line",
              "Add arrows showing direction (N to S outside the magnet)",
              "First feature: run from N to S outside the magnet / never cross / closer together where the field is stronger / form closed loops",
              "Second, different feature from: run from N to S outside the magnet / never cross / closer together where the field is stronger / form closed loops",
            ],
            commonError: "Forgetting to mark the direction (arrows) on the field lines, or drawing lines that cross.",
            guideRef: "Magnets, Poles and Magnetic Fields",
            difficulty: "core",
            hints: [
              "Describe the step-by-step plotting method using the compass needle ends.",
              "Explain how successive dots are joined into a line.",
              "Recall properties of field lines: direction (N→S outside), spacing and that they never cross.",
            ],
          },
          {
            id: "phys-magnetism-bq1-03",
            question: "Explain the difference between a magnetically hard material and a magnetically soft material. Give one example of each and state a use for each that depends on this property.",
            marks: 6,
            modelAnswer:
              "A magnetically hard material is difficult to magnetise but, once magnetised, retains its magnetism strongly; it is used for permanent magnets. An example is steel, used to make permanent bar magnets and compass needles. A magnetically soft material is easy to magnetise and easy to demagnetise — it loses its magnetism as soon as the magnetising field is removed. An example is soft iron, used as the core of an electromagnet (e.g. in a relay or electric bell) because it magnetises strongly when current flows and demagnetises when it stops.",
            markScheme: [
              "Hard: hard to magnetise but retains magnetism / keeps magnetism when field removed",
              "Hard example: steel (accept alnico, neodymium alloy or ferrite)",
              "Soft: easily magnetised AND easily demagnetised / loses magnetism when field removed",
              "Soft example: soft iron / iron",
              "Use of the hard material that needs it to KEEP its magnetism: permanent magnet / compass needle",
              "Use of the soft material that needs its magnetism to switch on and off: electromagnet core / relay / electric bell / transformer core",
            ],
            commonError: "Saying soft iron 'cannot be magnetised' — it magnetises easily; the point is that it also loses the magnetism easily.",
            guideRef: "Induced Magnetism, Permanent vs Temporary Magnets, and Electromagnets",
            difficulty: "core",
            hints: [
              "Define 'hard' and 'soft' in terms of retaining vs losing magnetism.",
              "Pick a clear example for each (steel; soft iron).",
              "Match each use to the property it relies on.",
            ],
          },
          {
            id: "phys-magnetism-bq1-04",
            question: "An iron rod is held near, but not touching, the north pole of a strong magnet, and is attracted to it. (a) Explain, in terms of induced magnetism, why the iron rod is attracted. (b) State what happens to the rod's magnetism when the magnet is removed, and why iron behaves this way.",
            marks: 5,
            modelAnswer:
              "(a) The magnet's field induces magnetism in the iron rod. The end of the rod nearest the magnet's north pole becomes an induced south pole (unlike poles attract), and the far end becomes a north pole. Because the near end is an unlike pole to the magnet, the rod is attracted towards the magnet. (b) When the magnet is removed, the iron rod loses almost all of its magnetism, because soft iron is magnetically soft (low coercivity): its domains return to random alignment as soon as the external field is removed.",
            markScheme: [
              "Magnet induces magnetism in the iron",
              "Near end becomes the opposite (induced south) pole to the magnet's north",
              "Unlike poles attract → rod attracted",
              "Iron loses (almost all) its magnetism when the magnet is removed",
              "Because soft iron is magnetically soft / domains return to random alignment",
            ],
            commonError: "Saying the near end becomes a north pole — induced magnetism always makes the near end the unlike (attracting) pole.",
            guideRef: "Induced Magnetism, Permanent vs Temporary Magnets, and Electromagnets",
            difficulty: "core",
            hints: [
              "Induced magnetism makes the near end the opposite pole.",
              "Opposite a north pole, the induced pole is south → attraction.",
              "Soft iron loses induced magnetism when the field is removed.",
            ],
          },
          {
            id: "phys-magnetism-bq1-05",
            question: "Sketch (describe in words) the magnetic field pattern between (a) two unlike poles (N facing S) and (b) two like poles (N facing N). For (b), explain what a 'neutral point' is.",
            marks: 5,
            modelAnswer:
              "(a) Between two unlike poles, the field lines run straight across the gap from the north pole to the south pole. They are roughly parallel and evenly spaced in the middle — a nearly uniform field. (b) Between two like poles (N facing N), the field lines from each magnet point away from their poles and push against each other, so the lines bow outward (curve away) on either side and do not pass straight through. Midway between the two poles there is a neutral point: a point where the two equal and opposite fields exactly cancel, so the resultant magnetic field is zero and a plotting compass there has no definite direction.",
            markScheme: [
              "Unlike poles: straight lines from N to S across the gap / parallel, evenly spaced / uniform",
              "Like poles: lines bow outward / curve away from each other",
              "Lines do not pass straight across between like poles",
              "Neutral point: the resultant magnetic field there is zero / there is no magnetic field at that point",
              "Because the two equal and opposite fields cancel / it is midway between the two equal poles / a compass there has no definite direction",
            ],
            commonError: "Describing a neutral point as a place of maximum field — it is the opposite: the field is zero there.",
            guideRef: "Magnets, Poles and Magnetic Fields",
            difficulty: "core",
            hints: [
              "Contrast the straight, parallel pattern (unlike poles) with the bowing-out pattern (like poles).",
              "A neutral point is where fields cancel.",
              "At a neutral point the resultant field is zero.",
            ],
          },
          {
            id: "phys-magnetism-bq1-06",
            question: "A student has two identical-looking steel bars. One is a permanent magnet and one is an unmagnetised piece of steel. Describe a test, using only the two bars, that reliably identifies which is the magnet. Explain why your test works.",
            marks: 4,
            modelAnswer:
              "Hold one bar fixed and bring an END of one bar near the MIDDLE (centre) of the other. A magnet's field is strongest at its poles (the ends) and weakest at its middle, where there is effectively no external pole. If the bar you are holding is the magnet, its end will attract the middle of the other bar (the other bar's middle is magnetic material and is attracted). But the middle of a magnet produces no attraction, so if you bring the end of the non-magnet to the middle of the magnet you feel little or no force. So: the bar whose END attracts the MIDDLE of the other is the magnet; if you bring an end to the middle and feel no attraction, the bar providing the middle is the magnet. (Repulsion is the definitive test of magnetism, but only attraction/no-attraction is available with the middle.) The test works because attraction can happen with either a magnet or unmagnetised steel, but the MIDDLE of a magnet exerts almost no force — so testing at the middle distinguishes them.",
            markScheme: [
              "Bring the end of one bar to the MIDDLE/centre of the other",
              "A magnet's poles (ends) are strong but its middle is (almost) neutral",
              "End of the magnet attracts the middle of the other bar",
              "Bringing a non-magnet end to the magnet's middle gives little/no attraction → identifies which is the magnet (only repulsion / the neutral-middle test is conclusive)",
            ],
            commonError: "Saying 'see which one attracts the other' — both bars attract (a magnet attracts unmagnetised steel), so plain attraction does not identify the magnet. Use the neutral middle: with only these two bars you can never see repulsion, because only one of them is a magnet.",
            guideRef: "Magnets, Poles and Magnetic Fields",
            difficulty: "challenge",
            hints: [
              "Plain attraction is not conclusive — unmagnetised steel is attracted to a magnet too.",
              "Only repulsion, or the neutral middle of a magnet, gives a definitive answer.",
              "A magnet's middle exerts almost no force; test an end against the middle.",
            ],
          },
          {
            id: "phys-magnetism-bq1-07",
            question: "Explain why cutting a bar magnet in half does not produce one separate north pole and one separate south pole. Refer to magnetic domains in your answer.",
            marks: 4,
            modelAnswer:
              "A magnet is made of many tiny aligned magnetic domains (regions whose atomic magnets point the same way). The poles appear at the ends because that is where the aligned domains meet the surface; the interior fields effectively cancel side to side. When you cut the magnet in half, each half still contains a full set of aligned domains, so each half develops its own north and south pole at its ends. You therefore get two complete magnets, never a single isolated pole — magnetic poles always exist in N–S pairs.",
            markScheme: [
              "Magnet contains many aligned magnetic domains",
              "Poles appear at the ends of the aligned arrangement",
              "Cutting leaves each half with aligned domains → each gains its own N and S pole",
              "Result is two complete magnets / poles always occur in N–S pairs",
            ],
            commonError: "Thinking the north and south 'halves' can be physically separated — the poles are a property of the whole aligned arrangement, not separate objects inside the magnet.",
            guideRef: "Magnets, Poles and Magnetic Fields",
            difficulty: "challenge",
            hints: [
              "Think about why the poles appear at the ends (aligned domains).",
              "Each piece still contains aligned domains after cutting.",
              "So each piece becomes a complete magnet with both poles.",
            ],
          },
          {
            id: "phys-magnetism-bq1-08",
            question: "State three magnetic materials and two non-magnetic materials. Explain what is meant by saying a material is 'non-magnetic'.",
            marks: 4,
            modelAnswer:
              "Magnetic materials (any three): iron, steel, nickel, cobalt. Non-magnetic materials (any two): copper, aluminium, brass, plastic, wood. A non-magnetic material is one that is not attracted to a magnet (and is not repelled by it either) — it is simply unaffected by a magnetic field and cannot itself be magnetised.",
            markScheme: [
              "Three magnetic materials from: iron / steel / nickel / cobalt",
              "Any two non-magnetic materials, e.g. copper / aluminium / brass / plastic / wood / glass / paper",
              "Non-magnetic = not attracted to a magnet",
              "Not repelled either / unaffected by the field / cannot be magnetised",
            ],
            commonError: "Listing copper or aluminium as magnetic — these conduct electricity well but are not magnetic.",
            guideRef: "Magnets, Poles and Magnetic Fields",
            difficulty: "warmup",
          },
          {
            id: "phys-magnetism-bq1-09",
            question: "The Earth has a magnetic field similar to that of a giant bar magnet. (a) State which magnetic pole (N or S) is located near the Earth's geographic North. (b) Explain how this is consistent with the way a freely-suspended compass needle behaves.",
            marks: 4,
            modelAnswer:
              "(a) A magnetic south pole is located near the Earth's geographic North. (b) The north-seeking (north) pole of a freely-suspended compass needle points towards the Earth's geographic North. Since unlike poles attract, the compass's north pole must be attracted by a magnetic south pole; therefore the Earth's geographic North must act as a magnetic south pole. The compass needle aligns with the Earth's field, which runs (outside the Earth) towards that southern-type pole in the geographic north.",
            markScheme: [
              "Geographic North is a magnetic south pole",
              "Compass north (north-seeking) pole points to geographic North",
              "Unlike poles attract",
              "The pole at geographic North must be a magnetic south pole, because it attracts the compass's north end",
            ],
            commonError: "Assuming the geographic North is a magnetic north pole — it must be a magnetic south for the compass's north end to be attracted to it.",
            guideRef: "Magnets, Poles and Magnetic Fields",
            difficulty: "core",
            hints: [
              "Recall which end of a compass points north.",
              "Use 'unlike poles attract' on the compass's north end.",
              "The attracting pole at geographic North must therefore be magnetic south.",
            ],
          },
          {
            id: "phys-magnetism-bq1-10",
            question: "A horseshoe magnet has its two poles close together facing one another. Explain why the magnetic field in the gap between the poles is strong and nearly uniform, and give one practical reason this is useful.",
            marks: 4,
            modelAnswer:
              "In a horseshoe magnet the north and south poles are brought close together and face each other across a small gap. This is like having two unlike poles close together: the field lines run straight across the gap from N to S, they are concentrated into a small region (so closely spaced → strong) and parallel and evenly spaced (→ uniform). A strong, uniform field is useful, for example, in a simple motor or a motor-effect experiment: the force on a wire carrying a current is large, and it is the same wherever the wire is in the gap.",
            markScheme: [
              "Poles face each other across a small gap (unlike poles close together)",
              "Field lines run straight across from N to S, concentrated → strong (closely spaced)",
              "Parallel and evenly spaced → uniform",
              "Use, e.g. simple motor / motor-effect experiment: the force on a current-carrying wire is large and the same anywhere in the gap (accept any sensible use, e.g. loudspeaker, generator, meter)",
            ],
            commonError: "Confusing 'strong' with 'uniform' — the close spacing makes it strong; the parallel, even spacing makes it uniform.",
            guideRef: "Magnets, Poles and Magnetic Fields",
            difficulty: "core",
            hints: [
              "A horseshoe brings unlike poles close together.",
              "Closely-spaced lines → strong; parallel even lines → uniform.",
              "Name a device that needs a constant force (motor / meter).",
            ],
          },
        ],
      },
      {
        id: "phys-magnetism-bankqa-2",
        title: "Question Bank — Structured Paper 2",
        description: "The magnetic effect of a current, solenoids and electromagnet applications.",
        questions: [
          {
            id: "phys-magnetism-bq2-01",
            question: "Describe the shape of the magnetic field around a long straight wire carrying a current, and explain how its strength varies with distance from the wire. State how the field direction is found.",
            marks: 4,
            modelAnswer:
              "The field around a long straight current-carrying wire consists of concentric circles centred on the wire, lying in planes at right angles to the wire. The field is strongest close to the wire (where the circles are most closely spaced) and gets weaker further away. The direction of the field is found using the right-hand grip rule: grip the wire with the right hand so the thumb points in the direction of the conventional current; the curled fingers then show the direction in which the field lines circle the wire.",
            markScheme: [
              "Field lines are concentric circles around the wire (in planes perpendicular to it)",
              "Field is strongest close to the wire / lines are more closely spaced near the wire",
              "Field weakens with distance from the wire",
              "Direction found by the right-hand grip rule (thumb = conventional current, fingers curl = field)",
            ],
            commonError: "Describing the field as straight lines along the wire — the lines circle the wire.",
            guideRef: "Induced Magnetism, Permanent vs Temporary Magnets, and Electromagnets",
            difficulty: "core",
            hints: [
              "The lines form closed circles around the wire.",
              "Closeness of lines indicates strength — strongest near the wire.",
              "Use the right-hand grip rule for direction.",
            ],
          },
          {
            id: "phys-magnetism-bq2-02",
            question: "State three ways of increasing the strength of an electromagnet. For each, briefly explain why it works.",
            marks: 6,
            modelAnswer:
              "1. Increase the current in the coil: the magnetic field is proportional to the current, so more current gives a stronger field. 2. Increase the number of turns on the coil: the field depends on the ampere-turns (current × turns), so more turns over the same length increases the field. 3. Add (or use) a soft-iron core: the iron becomes magnetised by induction and its domains align with the coil's field, adding a much larger field of their own and concentrating the field lines, greatly strengthening the electromagnet.",
            markScheme: ["First way: increase the current in the coil (accept: raise the supply voltage so that the current is larger)","Why: a larger current produces a stronger magnetic field / field ∝ current","Second way: increase the number of turns / wind the turns closer together","Why: each turn adds its own field / more ampere-turns","Third way: add (or use) a soft-iron core","Why: the iron is magnetised by induction / its domains line up and add to the field / it concentrates the field lines"],
            commonError: "Listing 'use a longer wire' or 'higher voltage' vaguely — the factors are current, number of turns, and a soft-iron core.",
            guideRef: "Induced Magnetism, Permanent vs Temporary Magnets, and Electromagnets",
            difficulty: "core",
            hints: [
              "Think about what the field depends on: current and turns.",
              "There is also a material factor — the core.",
              "Explain the core in terms of induced magnetism in the iron.",
            ],
          },
          {
            id: "phys-magnetism-bq2-03",
            question: "Describe the construction and action of a relay. Explain clearly how a small current in one circuit is able to switch on a much larger current in a separate circuit, and state one advantage of using a relay.",
            marks: 6,
            modelAnswer:
              "A relay has an electromagnet (a coil on a soft-iron core) in the control (low-current) circuit, a pivoted soft-iron armature, and a pair of contacts in the separate high-current circuit. When a small current flows in the control circuit, it magnetises the electromagnet, which attracts the soft-iron armature. The armature pivots and pushes the contacts of the second circuit together, completing it and switching on the large current. When the control current stops, the soft iron loses its magnetism, a spring pulls the armature back, and the contacts open, switching the large current off. One advantage: the two circuits are electrically isolated, so a small, safe control current (e.g. from a sensor or low-voltage switch) can safely switch a high-current/high-voltage circuit.",
            markScheme: [
              "Electromagnet (coil on soft-iron core) in the control circuit",
              "Pivoted soft-iron armature and contacts in the separate circuit",
              "Small current magnetises electromagnet → attracts armature",
              "Armature moves and closes the contacts of the second circuit → large current flows",
              "When control current stops, soft iron demagnetises, spring returns armature, contacts open",
              "Advantage: electrical isolation / a small/safe current switches a large/dangerous one",
            ],
            commonError: "Implying the large current flows through the electromagnet — the two circuits are separate and isolated.",
            guideRef: "Induced Magnetism, Permanent vs Temporary Magnets, and Electromagnets",
            difficulty: "core",
            hints: [
              "Identify the two separate circuits and the parts in each.",
              "Describe the chain: control current → electromagnet → armature → contacts close.",
              "State the isolation advantage.",
            ],
          },
          {
            id: "phys-magnetism-bq2-04",
            question: "A solenoid is wound on a cardboard tube. Looking at the right-hand end, the conventional current flows clockwise around the coil. (a) State which pole is at the right-hand end. (b) Name the rule you used and say how it gives this pole. (c) State what happens to the poles if the current direction is reversed.",
            marks: 4,
            modelAnswer:
              "(a) The right-hand end is a south pole. (b) The end rule (clock rule): viewed from the end, a clockwise current traces an 'S' (south pole); an anticlockwise current traces an 'N' (north pole). (Equivalently the right-hand grip rule for a solenoid.) (c) If the current is reversed, the poles swap over: the right-hand end becomes a north pole and the left-hand end becomes a south pole.",
            markScheme: [
              "Right-hand end is a south pole",
              "Rule named: end rule / clock rule / right-hand grip rule for a solenoid",
              "Clockwise (viewed from the end) = S / anticlockwise = N / right hand: fingers curl with the current and the thumb points to the N pole",
              "The poles swap over / the right-hand end becomes a north pole",
            ],
            commonError: "Forgetting that the viewing end matters — clockwise as seen from one end is anticlockwise from the other.",
            guideRef: "Induced Magnetism, Permanent vs Temporary Magnets, and Electromagnets",
            difficulty: "core",
            hints: [
              "Use the clock/end rule: clockwise = S, anticlockwise = N (as you look at that end).",
              "Apply it to the right-hand end.",
              "Reversing current swaps N and S.",
            ],
          },
          {
            id: "phys-magnetism-bq2-05",
            question: "Explain why a soft-iron core (rather than a steel core) is used in an electromagnet, in a relay, and in an electric bell. Refer to what the core must do each time the current changes.",
            marks: 5,
            modelAnswer:
              "These devices need a magnet that switches on and off rapidly. Soft iron is magnetically soft: it magnetises strongly when current flows (greatly increasing the field by induction) and demagnetises almost completely the instant the current stops. In a relay or electric bell the armature must be released as soon as the control current is interrupted, so the core must lose its magnetism immediately — soft iron does this. Steel is magnetically hard: it would retain its magnetism after the current stopped, so the armature would stay attracted and the relay/bell would not reset or repeat. Therefore soft iron, with its low coercivity, is essential for any electromagnet whose magnetism must switch off cleanly.",
            markScheme: [
              "Devices need magnetism that switches on AND off",
              "Soft iron magnetises strongly when current flows (amplifies field by induction)",
              "Soft iron demagnetises immediately when current stops",
              "Steel would retain magnetism / stay magnetised after current stops",
              "So armature would not be released / bell would not repeat / relay would not reset — soft iron needed",
            ],
            commonError: "Saying soft iron is used 'because it is stronger' — the real reason is that it loses its magnetism instantly when the current stops.",
            guideRef: "Induced Magnetism, Permanent vs Temporary Magnets, and Electromagnets",
            difficulty: "core",
            hints: [
              "These devices switch the magnet on and off.",
              "Soft iron magnetises easily AND loses magnetism easily.",
              "Steel would stay magnetised and the mechanism would not reset.",
            ],
          },
          {
            id: "phys-magnetism-bq2-06",
            question: "Describe the construction and action of an electric bell, explaining why it rings repeatedly rather than just once when the switch is held down.",
            marks: 6,
            modelAnswer:
              "An electric bell has an electromagnet (coil on a soft-iron core), a springy soft-iron armature carrying a striker (hammer), a gong, and a make-and-break contact. When the switch is pressed, current flows through the electromagnet, which magnetises and attracts the armature. The armature moves towards the electromagnet, so the striker hits the gong and makes a sound. As the armature moves, it separates from the contact, breaking the circuit. With no current the soft-iron core instantly loses its magnetism, so the spring pulls the armature back to its original position. This remakes the contact, current flows again, and the whole cycle repeats. Because the contact is repeatedly made and broken while the switch is held down, the striker hits the gong over and over, producing a continuous ringing.",
            markScheme: [
              "Electromagnet (coil on soft-iron core), springy armature with striker, gong, make-and-break contact",
              "Current magnetises electromagnet → attracts armature → striker hits gong (sound)",
              "Armature movement breaks the contact / circuit",
              "Soft iron loses magnetism → spring returns armature",
              "Contact remade → current flows again",
              "Cycle repeats continuously → repeated ringing",
            ],
            commonError: "Omitting the make-and-break contact — without it the armature would be pulled in once and stay there, giving a single ring only.",
            guideRef: "Induced Magnetism, Permanent vs Temporary Magnets, and Electromagnets",
            difficulty: "core",
            hints: [
              "List the parts, including the make-and-break contact.",
              "Trace the cycle: attract → strike → break circuit → release → remake.",
              "Explain that the make-and-break makes it repeat.",
            ],
          },
          {
            id: "phys-magnetism-bq2-07",
            question: "Two long straight parallel wires carry currents in opposite directions. (a) State whether the wires attract or repel. (b) Explain your answer using the magnetic fields of the two wires.",
            marks: 4,
            modelAnswer:
              "(a) The wires repel each other. (b) Each wire produces a circular magnetic field around itself (right-hand grip rule). With currents in opposite directions, in the region between the wires the two circular fields point in the same direction, so they add and the field there is strong; outside the pair the fields tend to cancel. Each wire lies in the field of the other and experiences a motor-effect force directed away from the other wire, so the wires are pushed apart — they repel.",
            markScheme: [
              "Wires repel",
              "Each wire produces a circular field (right-hand grip rule)",
              "Opposite currents → fields add between the wires (strong field between)",
              "Each wire feels a motor-effect force pushing it away from the other / each wire is pushed from the stronger field between them towards the weaker field outside",
            ],
            commonError: "Mixing up the cases: same-direction currents attract, opposite-direction currents repel.",
            guideRef: "Induced Magnetism, Permanent vs Temporary Magnets, and Electromagnets",
            difficulty: "challenge",
            hints: [
              "Sketch each wire's circular field.",
              "Opposite currents → fields reinforce between the wires.",
              "Each wire experiences a motor-effect force in the other's field — here outward.",
            ],
          },
          {
            id: "phys-magnetism-bq2-08",
            question: "Sketch (describe) the magnetic field pattern of a current-carrying solenoid, and explain why it is so similar to that of a bar magnet. State one difference between the two.",
            marks: 5,
            modelAnswer:
              "Outside the solenoid the field lines emerge from one end (the north pole) and curve round to enter the other end (the south pole), exactly like the field of a bar magnet. Inside the solenoid the field lines are straight, close together, parallel to the axis, and point from the south end to the north end, giving a strong, nearly uniform field. The pattern matches a bar magnet because the aligned circular fields of each turn add together along the axis to produce a single overall N–S field. One difference: the solenoid's magnetism can be switched off (by stopping the current) and its poles reversed (by reversing the current), whereas a permanent bar magnet's field is always present and fixed.",
            markScheme: ["Outside: lines leave the N end and curve round to enter the S end","Inside: straight lines parallel to the axis","Inside, the lines are close together and evenly spaced / the field is strong and nearly uniform","Similar to a bar magnet because the fields of all the turns add up to one overall N–S field","One difference: the solenoid's field can be switched off / reversed / made stronger or weaker by changing the current, but a permanent magnet's field cannot"],
            commonError: "Forgetting the inside field — the strong, uniform internal field is a key feature of the solenoid.",
            guideRef: "Induced Magnetism, Permanent vs Temporary Magnets, and Electromagnets",
            difficulty: "core",
            hints: [
              "Describe both the external (bar-magnet-like) and internal (uniform) fields.",
              "Explain why: the turns' fields combine into one N–S field.",
              "A key difference is switchability / reversibility.",
            ],
          },
          {
            id: "phys-magnetism-bq2-09",
            question: "A magnetic circuit breaker is used instead of a fuse to protect a circuit. (a) Explain how the electromagnet inside it switches off the circuit when the current is too large. (b) State one advantage of a circuit breaker over a fuse.",
            marks: 5,
            modelAnswer:
              "(a) The circuit current flows through the electromagnet's coil. Under normal current the electromagnet is too weak to operate the switch. If the current becomes too large (e.g. a fault), the electromagnet becomes strong enough to attract a soft-iron catch/bolt. This releases a spring-loaded contact, which springs apart and breaks the circuit, stopping the current. (b) Advantage: a circuit breaker can be reset (switched back on) after the fault is cleared, whereas a fuse must be replaced. (It also operates faster than a fuse.)",
            markScheme: [
              "Circuit current flows through the electromagnet coil",
              "A current that is too large makes the electromagnet much stronger / strong enough to work the switch",
              "So it attracts a soft-iron catch / bolt / armature",
              "This releases a spring / opens the switch, breaking the circuit so that the current stops",
              "Advantage: can be reset rather than replaced / operates faster than a fuse",
            ],
            commonError: "Describing a fuse (a wire that melts) instead of the electromagnetic tripping mechanism of a circuit breaker.",
            guideRef: "Induced Magnetism, Permanent vs Temporary Magnets, and Electromagnets",
            difficulty: "core",
            hints: [
              "The protected current itself passes through the electromagnet.",
              "A large current strengthens it enough to release a catch.",
              "Compare resetting vs replacing for the advantage.",
            ],
          },
          {
            id: "phys-magnetism-bq2-10",
            question: "A magnetic crane in a scrapyard uses an electromagnet of 500 turns to lift steel. The operator wants it to lift a heavier load. (a) Suggest two changes that would increase the lifting force, and explain each. (b) Explain why a permanent magnet of the same strength could not be used for this job.",
            marks: 5,
            modelAnswer:
              "(a) Increase the current through the coil: the magnetic field strength is proportional to the current, so a stronger field grips the steel more firmly. Increase the number of turns on the coil (e.g. above 500): the field depends on the ampere-turns, so more turns at the same current give a stronger field. (A soft-iron core also concentrates the field.) (b) A permanent magnet would pick up the steel but could not release it on demand — there is no way to switch its magnetism off. The whole point of the crane is to lift the scrap, carry it, and then drop it where required by switching off the current; only an electromagnet allows this controlled release.",
            markScheme: [
              "First change: increase the current / increase the number of turns / add or enlarge the soft-iron core",
              "Second, different change from: increase the current / increase the number of turns / add or enlarge the soft-iron core",
              "Explains the changes: more current or more turns gives a stronger magnetic field / the iron core is magnetised and adds to the field → larger force on the steel",
              "Permanent magnet cannot be switched off",
              "Crane must release the load on demand → needs switchable (electro)magnet",
            ],
            commonError: "Suggesting 'use a bigger permanent magnet' — the essential feature is being able to switch the magnetism off to drop the load.",
            guideRef: "Induced Magnetism, Permanent vs Temporary Magnets, and Electromagnets",
            difficulty: "core",
            hints: [
              "Recall the factors that strengthen an electromagnet.",
              "Pick two and explain each in terms of the field.",
              "The crane must DROP the load — what does that require?",
            ],
          },
        ],
      },
      {
        id: "phys-magnetism-bankqa-3",
        title: "Question Bank — Structured Paper 3",
        description: "The motor effect, Fleming's left-hand rule and the d.c. motor.",
        questions: [
          {
            id: "phys-magnetism-bq3-01",
            question: "A straight horizontal copper rod rests freely across two parallel metal rails placed inside a uniform magnetic field pointing vertically upward. When a d.c. power supply is switched on, conventional current flows through the rod from south to north. (a) Use Fleming's Left-Hand Rule to state the direction in which the rod rolls. (b) State two ways to increase the force pushing the rod along the rails. (c) State what happens to the motion of the rod if the power-supply leads are swapped.",
            marks: 4,
            modelAnswer:
              "(a) Using Fleming's Left-Hand Rule: First finger (Field) points vertically upward and seCond finger (Current) points due north, so the thuMb (Motion/force) points due east — the rod rolls due east. (b) Increase the current in the rod, or use a stronger magnet (stronger magnetic field). (c) Swapping the leads reverses the current direction, so the force reverses and the rod rolls due west.",
            markScheme: [
              "Rod rolls due east (correctly applying Fleming's Left-Hand Rule: field up, current north)",
              "First way to increase the force: increase the current / use a stronger magnet (stronger field) / have a longer length of rod in the field",
              "Second, different way from: increase the current / use a stronger magnet (stronger field) / have a longer length of rod in the field",
              "Swapping the supply leads reverses the force / makes the rod roll due west",
            ],
            commonError: "Using the right hand instead of the left hand (giving west instead of east), or stating that swapping the leads stops the rod from moving.",
            guideRef: "The Motor Effect and Fleming's Left-Hand Rule",
            difficulty: "warmup",
            hints: [
              "Use Fleming's Left-Hand Rule: First = Field (upward), seCond = Current (north), thuMb = Force.",
              "Recall the factors that make the motor-effect force larger.",
              "Reversing only the current reverses the direction of the motor-effect force.",
            ],
          },
          {
            id: "phys-magnetism-bq3-02",
            question: "State Fleming's Left-Hand Rule in full, identifying what each of the first finger, second finger and thumb represents. Then use it to find the direction of the force on a wire in which the conventional current flows due east while the magnetic field points due north (both horizontal).",
            marks: 5,
            modelAnswer:
              "Fleming's Left-Hand Rule: hold the thumb, first finger and second finger of the left hand mutually at right angles. The First finger points in the direction of the magnetic Field (N to S), the seCond finger points in the direction of the conventional Current, and the thuMb points in the direction of the Motion (force). With the field pointing north (first finger north) and the current pointing east (second finger east), the left hand gives the thumb pointing vertically upward — so the force on the wire is directed upward.",
            markScheme: [
              "First finger = Field (N to S)",
              "Second finger = (conventional) Current",
              "Thumb = Motion / force",
              "Thumb and two fingers held at right angles to each other / mutually perpendicular",
              "Force is directed upward (field north, current east → force up)",
            ],
            commonError: "Using the right hand (that is for induction/generators) or pointing the second finger along electron flow instead of conventional current.",
            guideRef: "The Motor Effect and Fleming's Left-Hand Rule",
            difficulty: "core",
            hints: [
              "Assign First = Field, seCond = Current, thuMb = Motion.",
              "Point first finger north, second finger east.",
              "Read off the thumb direction — it points up.",
            ],
          },
          {
            id: "phys-magnetism-bq3-03",
            question: "State the factors that determine the size of the force on a current-carrying conductor in a magnetic field. Explain what happens to the force as the angle between the conductor and the magnetic field lines changes from 90° to 0°.",
            marks: 5,
            modelAnswer:
              "The size of the motor-effect force increases when the current in the conductor is larger, when the magnetic field is stronger, or when a greater length of conductor lies inside the magnetic field. The force is greatest when the conductor is perpendicular (at 90°) to the magnetic field lines. As the conductor is turned from 90° towards 0°, the force steadily decreases because a smaller component of the current cuts across the field lines. When the conductor is parallel (at 0°) to the field lines, the force is zero.",
            markScheme: [
              "Larger current increases the force",
              "Stronger magnetic field increases the force (accept: a greater length of wire in the field)",
              "Force is greatest / maximum when the conductor is perpendicular (90°) to the field lines",
              "Force decreases steadily as the angle decreases from 90° towards 0°",
              "Force is zero when the conductor is parallel (0°) to the field lines",
            ],
            commonError: "Stating the force stays constant for all angles — it decreases from maximum at 90° to zero when the wire lies parallel to the field lines.",
            guideRef: "The Motor Effect and Fleming's Left-Hand Rule",
            difficulty: "core",
            hints: [
              "Name the qualitative factors that make the motor-effect force bigger.",
              "Compare a wire at 90° (perpendicular) to a wire at 0° (parallel) to the field.",
              "Describe how the force changes smoothly between those two extremes.",
            ],
          },
          {
            id: "phys-magnetism-bq3-04",
            question: "Explain how a moving-coil loudspeaker uses the motor effect to convert an alternating electrical signal into sound waves. State how the sound changes if (a) the amplitude of the alternating current increases, and (b) the frequency of the alternating current increases.",
            marks: 5,
            modelAnswer:
              "The loudspeaker contains a coil attached to a paper cone, sitting inside the magnetic field of a permanent magnet. When an alternating current flows in the coil, the magnetic field of the coil interacts with the permanent magnet's field, producing a motor-effect force on the coil. Because the current continually reverses direction, the force continually reverses direction, making the coil and cone vibrate back and forth. The vibrating cone pushes air molecules back and forth to produce longitudinal sound waves (compressions and rarefactions). (a) Increasing the amplitude of the a.c. increases the maximum force and amplitude of cone vibration, making the sound louder. (b) Increasing the frequency of the a.c. makes the cone vibrate more times per second, producing a higher-pitched sound.",
            markScheme: [
              "Coil carrying a.c. sits in the magnetic field of a permanent magnet and experiences a motor-effect force",
              "As the alternating current reverses direction, the force reverses direction",
              "The coil and attached cone vibrate back and forth, creating compressions and rarefactions (sound waves) in air",
              "(a) Larger current amplitude → larger force / vibration amplitude → louder sound",
              "(b) Higher current frequency → cone vibrates faster → higher-pitched sound",
            ],
            commonError: "Confusing amplitude with pitch or forgetting to explain that alternating current reverses the direction of the force to cause back-and-forth vibration.",
            guideRef: "The Motor Effect and Fleming's Left-Hand Rule",
            difficulty: "core",
            hints: [
              "Start with the interaction between the current-carrying coil and the permanent magnet.",
              "Explain why alternating current causes vibration rather than a single push.",
              "Link amplitude to loudness and frequency to pitch.",
            ],
          },
          {
            id: "phys-magnetism-bq3-05",
            question: "Describe the structure and action of a simple d.c. motor. Your answer should explain how continuous rotation in one direction is achieved.",
            marks: 6,
            modelAnswer:
              "A simple d.c. motor has a rectangular coil of wire mounted on an axle so it can rotate, placed between the poles of a permanent magnet, with the ends of the coil connected to a split-ring commutator. Carbon brushes press against the commutator to carry current from the d.c. supply to the coil. When current flows, each side of the coil carries current at right angles to the field, so by the motor effect the two sides experience forces in opposite directions (Fleming's Left-Hand Rule). This pair of forces forms a couple that produces a turning effect (torque), rotating the coil. As the coil passes the vertical (dead-centre) position, the split-ring commutator reverses the current direction in the coil. This keeps the forces acting in the correct sense so that the torque always turns the coil the same way, giving continuous rotation in one direction.",
            markScheme: [
              "Rectangular coil on an axle between magnet poles",
              "Connected via split-ring commutator and carbon brushes to a d.c. supply",
              "Current + field → motor-effect force on each side, opposite on the two sides (Fleming's Left-Hand Rule)",
              "Forces form a couple → turning effect / torque rotates the coil",
              "Commutator reverses the current each half-turn (at the vertical position)",
              "So torque acts in the same rotational sense → continuous one-way rotation",
            ],
            commonError: "Omitting the commutator's role, or saying it 'keeps the current the same' — it reverses the current each half-turn to maintain one-way rotation.",
            guideRef: "The Motor Effect and Fleming's Left-Hand Rule",
            difficulty: "core",
            hints: [
              "List the parts: coil, magnet, commutator, brushes, supply.",
              "Explain the forces on the two sides (motor effect → couple → torque).",
              "Explain how the commutator gives continuous one-way rotation.",
            ],
          },
          {
            id: "phys-magnetism-bq3-06",
            question: "Explain what happens to the turning effect on the coil of a d.c. motor as it rotates from the position where its plane is parallel to the field, to the position where its plane is perpendicular to the field. Explain the role of the commutator at the perpendicular position.",
            marks: 5,
            modelAnswer:
              "When the plane of the coil is parallel to the field, the two long sides are perpendicular to the field and the forces on them act tangentially, at the maximum perpendicular distance — so the turning effect (torque) is at its maximum. As the coil rotates towards the position where its plane is perpendicular to the field, the perpendicular distance over which the forces act decreases, so the torque falls, reaching zero when the plane is perpendicular to the field (the dead-centre position), where the forces act straight along the coil and produce no turning effect. At this dead-centre position the split-ring commutator reverses the current in the coil. The coil carries on past dead-centre by its own momentum, and because the current has reversed, the forces now act in the correct sense to keep turning the coil the same way rather than pushing it back.",
            markScheme: [
              "Plane parallel to field → torque is maximum (forces at greatest perpendicular distance)",
              "As coil turns, torque decreases",
              "Plane perpendicular to field (dead-centre) → torque is zero",
              "At dead-centre the commutator reverses the current in the coil",
              "Reversed current keeps the torque in the same rotational sense → coil keeps turning one way (helped by momentum)",
            ],
            commonError: "Thinking torque is maximum when the coil plane is perpendicular to the field — it is actually zero there (dead-centre).",
            guideRef: "The Motor Effect and Fleming's Left-Hand Rule",
            difficulty: "challenge",
            hints: [
              "Torque = force × perpendicular distance.",
              "Maximum torque when plane is parallel to the field; zero when perpendicular.",
              "At the zero-torque (dead-centre) point the commutator reverses the current.",
            ],
          },
          {
            id: "phys-magnetism-bq3-07",
            question: "A horizontal rectangular coil in a simple d.c. motor sits between a North pole on the left and a South pole on the right. When viewed from the front, conventional current flows INTO the page along the left side and OUT of the page along the right side. (a) Use Fleming's Left-Hand Rule to state the direction of the force on each side and whether the coil begins to rotate clockwise or anticlockwise. (b) State what happens to the direction of rotation if: (i) only the battery connections are reversed; (ii) both the battery connections AND the magnet poles are reversed at the same time.",
            marks: 4,
            modelAnswer:
              "(a) The magnetic field runs from left to right (N to S). By Fleming's Left-Hand Rule: on the left side (current into page), the force acts downward; on the right side (current out of page), the force acts upward. Together these opposite forces form a couple that turns the coil anticlockwise when viewed from the front. (b) (i) Reversing only the battery reverses the current on both sides, reversing both forces so the coil rotates clockwise. (ii) Reversing both the current and the magnetic field reverses each force twice, leaving the forces and the anticlockwise rotation direction unchanged.",
            markScheme: [
              "Force on the left side is downward AND force on the right side is upward (via Fleming's Left-Hand Rule)",
              "Coil rotates anticlockwise (when viewed from the front)",
              "(b)(i) Reversing battery alone reverses rotation to clockwise",
              "(b)(ii) Reversing both leaves the direction of rotation unchanged / still anticlockwise",
            ],
            commonError: "Predicting that reversing both the current and the magnet poles will reverse the motor — doing both cancels out and leaves the direction unchanged.",
            guideRef: "The Motor Effect and Fleming's Left-Hand Rule",
            difficulty: "challenge",
            hints: [
              "Field goes left to right (N to S). Apply Fleming's Left-Hand Rule separately to each side.",
              "Left side down + right side up → anticlockwise rotation.",
              "One reversal flips the spin direction; two simultaneous reversals cancel out.",
            ],
          },
          {
            id: "phys-magnetism-bq3-08",
            question: "A beam of electrons travels horizontally from left to right through a vacuum tube. A magnetic field is applied pointing into the page. (a) State the direction of the conventional current associated with the moving electrons. (b) Use Fleming's Left-Hand Rule to find the direction of the force on the beam, saying which way each finger points.",
            marks: 4,
            modelAnswer:
              "(a) Electrons are negative, so the conventional current is in the opposite direction to the electron motion: the conventional current points from right to left. (b) Apply Fleming's Left-Hand Rule: first finger (Field) points into the page; second finger (Current) points to the left; the thumb (force) then points downward. So the electron beam is deflected downward.",
            markScheme: [
              "Conventional current is opposite to electron flow → points right to left",
              "First finger (field) points into the page",
              "Second finger (conventional current) points to the left",
              "Force / deflection is downward (towards the bottom of the page)",
            ],
            commonError: "Using the electron direction as the current direction — conventional current is opposite to electron flow, which flips the force.",
            guideRef: "The Motor Effect and Fleming's Left-Hand Rule",
            difficulty: "challenge",
            hints: [
              "Electrons are negative, so conventional current points the opposite way.",
              "Current is therefore right-to-left.",
              "Apply the left-hand rule with field into the page → force downward.",
            ],
          },
          {
            id: "phys-magnetism-bq3-09",
            question: "List three changes that would increase the turning effect (and hence the speed) of a simple d.c. motor, and briefly justify each using the idea of the force on the coil sides.",
            marks: 5,
            modelAnswer:
              "1. Increase the current in the coil: a larger current creates a stronger magnetic field around the wire, producing a larger motor-effect force on each side and greater turning effect. 2. Use a stronger magnet: a stronger external magnetic field increases the force on each current-carrying side of the coil. 3. Increase the number of turns on the coil: each turn experiences a force, so more turns multiply the total force and turning effect. (Adding a soft-iron core to concentrate the magnetic field also helps.) A larger turning effect makes the motor accelerate to a higher speed.",
            markScheme: ["Increase the current in the coil","Use a stronger magnet / stronger magnetic field","Increase the number of turns on the coil (accept a larger coil or adding a soft-iron core in place of any one of these three)","A larger current or a stronger field gives a larger force on each side of the coil","With more turns a force acts on every turn, so the total force is larger / larger forces on the sides give a larger turning effect"],
            commonError: "Listing 'higher voltage' alone without linking it to a larger current and hence a larger force.",
            guideRef: "The Motor Effect and Fleming's Left-Hand Rule",
            difficulty: "core",
            hints: [
              "Recall the three main factors that increase the motor-effect force on a coil.",
              "Larger current, stronger magnetic field, and more turns all help.",
              "Link a larger force on the coil sides to a larger turning effect and faster spin.",
            ],
          },
          {
            id: "phys-magnetism-bq3-10",
            question: "A wire carrying a current sits between the poles of a magnet. A student notices the wire is pushed out of the field. (a) Explain, in terms of the two magnetic fields present, why the wire experiences a force. (b) State what the student should do to reverse the direction of this force, giving two separate methods.",
            marks: 5,
            modelAnswer:
              "(a) Two magnetic fields are present: the uniform field of the magnet, and the circular field produced by the current in the wire. These two fields combine: on one side of the wire they reinforce (field stronger) and on the other side they partly cancel (field weaker). The wire is pushed from the strong-field side towards the weak-field side — this is the motor-effect force. (b) To reverse the force: (i) reverse the direction of the current in the wire; or (ii) reverse the magnetic field by swapping the magnet's poles (turning the magnet around). Doing either one reverses the force; doing both together would leave the force unchanged.",
            markScheme: [
              "Two fields present: magnet's field and the wire's circular field",
              "Fields combine: reinforce on one side, cancel on the other (stronger/weaker regions)",
              "Wire pushed from strong-field side to weak-field side (motor-effect force)",
              "Reverse the current (one method)",
              "Reverse the field / swap the magnet's poles (second method)",
            ],
            commonError: "Saying reversing both the current and the field reverses the force — reversing both leaves the force direction unchanged.",
            guideRef: "The Motor Effect and Fleming's Left-Hand Rule",
            difficulty: "core",
            hints: [
              "Identify the two fields: the magnet's and the current's.",
              "They reinforce on one side and cancel on the other → a push.",
              "Reversing current OR field reverses the force (not both).",
            ],
          },
        ],
      },
      {
        id: "phys-magnetism-bankqa-4",
        title: "Question Bank — Structured Paper 4",
        description: "Electromagnetic induction, the a.c. generator and transformers.",
        questions: [
          {
            id: "phys-magnetism-bq4-01",
            question: "State what is meant by electromagnetic induction. List three ways of increasing the size of the e.m.f. induced when a bar magnet is moved into a coil.",
            marks: 4,
            modelAnswer:
              "Electromagnetic induction is the production of an e.m.f. (and a current, if the circuit is complete) in a conductor when the magnetic flux through it changes. Three ways to increase the induced e.m.f.: move the magnet faster (greater rate of change of flux); use a stronger magnet (greater flux density); use a coil with more turns.",
            markScheme: [
              "Induction = an e.m.f. (voltage) is produced when the magnetic flux through a coil changes / when a conductor cuts magnetic field lines / when a conductor or coil moves through a magnetic field",
              "Move the magnet faster / faster relative motion",
              "Use a stronger magnet / greater flux density",
              "Use more turns on the coil",
            ],
            commonError: "Saying 'increase the current' — there is no supply current here; the e.m.f. is induced by movement, so the factors are speed, field strength and turns.",
            guideRef: "Electromagnetic Induction and the A.C. Generator",
            difficulty: "warmup",
          },
          {
            id: "phys-magnetism-bq4-02",
            question: "A magnet is pushed into a coil connected to a galvanometer, then pulled out again. (a) Describe and explain the deflections seen on the galvanometer, using Lenz's law (Lenz's law is extension, beyond 4PH1). (b) State what is observed if the magnet is held still inside the coil, and why.",
            marks: 5,
            modelAnswer:
              "(a) As the magnet is pushed in, the flux through the coil increases, so an e.m.f. is induced and the galvanometer deflects one way. By Lenz's law the induced current flows in the direction that opposes the increase — the coil end facing the magnet becomes the same pole as the approaching pole, repelling it. When the magnet is pulled out, the flux decreases, so the e.m.f. and current reverse, and the galvanometer deflects the opposite way; the coil now attracts the magnet, opposing its removal. (b) When the magnet is held still inside the coil, the galvanometer reads zero, because the flux is no longer changing and so no e.m.f. is induced.",
            markScheme: [
              "Pushing in: flux increases → e.m.f. induced → deflection one way",
              "Pulling out: flux decreases → e.m.f. reverses → deflection the opposite way",
              "Lenz's law: the induced current opposes the change / repels the magnet as it goes in and attracts it as it comes out",
              "Magnet held still → no deflection / galvanometer reads zero",
              "Because the flux is not changing → no induced e.m.f.",
            ],
            commonError: "Thinking a stationary magnet inside the coil still gives a current — there must be a CHANGING flux for an e.m.f.",
            guideRef: "Electromagnetic Induction and the A.C. Generator",
            difficulty: "core",
            hints: [
              "Pushing in increases flux; pulling out decreases it → opposite deflections.",
              "Use Lenz's law: induced current opposes the change.",
              "A stationary magnet means constant flux → zero e.m.f.",
            ],
          },
          {
            id: "phys-magnetism-bq4-03",
            question: "Describe the structure and action of a simple a.c. generator (alternator). Explain how it produces an alternating output, saying when the e.m.f. is greatest and when it is zero, and state the function of the slip rings.",
            marks: 6,
            modelAnswer:
              "A simple a.c. generator has a coil of wire mounted on an axle so it can be rotated between the poles of a permanent magnet. The ends of the coil are connected to two slip rings, against which carbon brushes press to connect to the external circuit. When the coil is rotated (by a mechanical input), its sides cut through the magnetic field lines, so an e.m.f. is induced (electromagnetic induction). As the coil turns, the rate at which the sides cut field lines varies: it is greatest when the coil's plane is parallel to the field and zero when the plane is perpendicular to the field. Furthermore, each side moves up through the field during one half-turn and down through it during the next half-turn, so the induced e.m.f. reverses direction every half-turn — the output is alternating. The slip rings keep each end of the coil permanently connected to the same output terminal as the coil spins, so the alternating e.m.f. is delivered to the external circuit as a.c.",
            markScheme: [
              "Coil on an axle rotated between magnet poles",
              "Coil ends connected to two slip rings with brushes",
              "Rotation makes the sides cut field lines → induced e.m.f.",
              "e.m.f. is maximum (plane parallel to field) and zero (plane perpendicular) during a turn",
              "e.m.f. reverses every half-turn → alternating output",
              "Slip rings keep each coil end connected to the same terminal → delivers a.c.",
            ],
            commonError: "Saying the generator uses a commutator — that would rectify the output; an a.c. generator uses slip rings.",
            guideRef: "Electromagnetic Induction and the A.C. Generator",
            difficulty: "core",
            hints: [
              "List the parts: coil, magnet, slip rings, brushes.",
              "Rotation → sides cut field lines → e.m.f.",
              "Explain why it reverses each half-turn, and what slip rings do.",
            ],
          },
          {
            id: "phys-magnetism-bq4-04",
            question: "A transformer has 1200 turns on its primary coil and 100 turns on its secondary coil. The primary is connected to a 240 V a.c. supply. (a) Calculate the secondary voltage. (b) State whether this is a step-up or step-down transformer. (c) Explain why the transformer would not work if the 240 V supply were replaced by a 240 V d.c. supply.",
            marks: 5,
            modelAnswer:
              "(a) Using Vp/Vs = Np/Ns, Vs = Vp × (Ns/Np) = 240 × (100/1200) = 240 × (1/12) = 20 V. (b) It is a step-down transformer, because the secondary has fewer turns and the voltage is reduced. (c) With a steady d.c. supply the current in the primary is constant, so the magnetic flux in the core is constant (not changing). A changing flux is needed to induce an e.m.f. in the secondary; with no change in flux, no e.m.f. is induced and there is no output.",
            markScheme: [
              "Vs = Vp × Ns/Np, or Vs = 240 × 100/1200",
              "Vs = 20 V (with unit)",
              "Step-down transformer (fewer secondary turns / lower voltage)",
              "d.c. gives constant current → constant (unchanging) flux in the core",
              "No changing flux → no induced e.m.f. in the secondary → no output",
            ],
            commonError: "Inverting the ratio and getting 2880 V — for a step-down (fewer secondary turns) the output voltage must be smaller than the input.",
            guideRef: "Transformers and the National Grid",
            difficulty: "core",
            hints: [
              "Use Vp/Vs = Np/Ns and make Vs the subject.",
              "Vs = 240 × (100/1200).",
              "For (c), think about whether d.c. gives a changing flux.",
            ],
            solutions: [
              {
                label: "Turns/voltage equation",
                steps: [
                  "Vp/Vs = Np/Ns",
                  "Vs = Vp × (Ns/Np) = 240 × (100/1200)",
                  "Vs = 240 × (1/12) = 20 V",
                  "Fewer secondary turns and lower voltage → step-down",
                ],
              },
            ],
          },
          {
            id: "phys-magnetism-bq4-05",
            question: "An ideal transformer is used to step a 230 V supply down to 9.0 V to run a device that draws 1.5 A. (a) Calculate the primary current. (b) Calculate the power delivered to the device, and state the power drawn from the 230 V supply.",
            marks: 5,
            modelAnswer:
              "(a) For an ideal transformer VpIp = VsIs, so Ip = VsIs/Vp = (9.0 × 1.5)/230 = 13.5/230 = 0.0587 A ≈ 0.059 A. (b) Power delivered to the device = VsIs = 9.0 × 1.5 = 13.5 W. Because the transformer is ideal (100% efficient), the power drawn from the supply equals the output power = 13.5 W. (Check: VpIp = 230 × 0.0587 = 13.5 W.)",
            markScheme: ["VpIp = VsIs, or Ip = VsIs/Vp","Substitution: Ip = (9.0 × 1.5)/230","Ip = 0.059 A (allow 0.0587 A)","Power delivered to the device = VsIs = 9.0 × 1.5 = 13.5 W","Power drawn from the supply = 13.5 W (the same as the output, because the transformer is ideal)"],
            commonError: "Computing the primary current as larger than the secondary current — in a step-down transformer the primary current is SMALLER than the secondary current.",
            guideRef: "Transformers and the National Grid",
            difficulty: "core",
            hints: [
              "Use the power equation VpIp = VsIs.",
              "Rearrange for Ip = VsIs/Vp.",
              "For an ideal transformer, input power = output power.",
            ],
            solutions: [
              {
                label: "Ideal transformer power",
                steps: [
                  "VpIp = VsIs",
                  "Ip = VsIs / Vp = (9.0 × 1.5) / 230 = 13.5 / 230",
                  "Ip = 0.059 A",
                  "Output power = VsIs = 9.0 × 1.5 = 13.5 W = input power (ideal)",
                ],
              },
            ],
          },
          {
            id: "phys-magnetism-bq4-06",
            question: "Explain why electrical energy is transmitted across the country at very high voltage. Use the equations P = VI and P_loss = I²R in your explanation, and state the role of transformers at each end of the transmission line.",
            marks: 6,
            modelAnswer:
              "The power to be transmitted is fixed at P = VI. If the voltage V is made very high, then for the same power P the current I must be small (since I = P/V). The power wasted as heat in the transmission cables is P_loss = I²R, where R is the cable resistance. Because this loss depends on the square of the current, a small current means a very much smaller power loss, so transmitting at high voltage greatly reduces the energy wasted in the cables. A step-up transformer at the power-station end raises the generated voltage to a very high value (e.g. 132 kV–400 kV) for transmission, reducing the current. A step-down transformer near homes and factories then lowers the voltage again to a safer value (e.g. 230 V) for consumers to use.",
            markScheme: [
              "Power transmitted P = VI; for fixed P, high V means small I",
              "Power loss in cables P_loss = I²R",
              "Loss depends on I² → smaller current gives much smaller loss",
              "So high-voltage transmission reduces wasted energy/heat in cables",
              "Step-up transformer at the power station raises voltage (lowers current)",
              "Step-down transformer near consumers lowers the voltage again (to a safer, usable value such as 230 V)",
            ],
            commonError: "Saying high voltage 'gives more power' — the power is the same; high voltage simply lowers the current and so the I²R loss.",
            guideRef: "Transformers and the National Grid",
            difficulty: "core",
            hints: [
              "Use P = VI: for fixed P, raising V lowers I.",
              "Then use P_loss = I²R to show low I means low loss.",
              "Name the transformer at each end and what it does.",
            ],
          },
          {
            id: "phys-magnetism-bq4-07",
            question: "A power station delivers 800 kW of power to a transmission line at 40 kV. The transmission cables have a total resistance of 6.0 Ω. (a) Calculate the current in the cables. (b) Calculate the power lost as heat in the cables. (c) Calculate the percentage of the transmitted power that is lost in the cables.",
            marks: 6,
            modelAnswer:
              "(a) I = P/V = 800 000 / 40 000 = 20 A. (b) P_loss = I²R = 20² × 6.0 = 400 × 6.0 = 2400 W = 2.4 kW. (c) Percentage lost = (P_loss / P) × 100 = (2400 / 800 000) × 100 = 0.30%.",
            markScheme: [
              "I = P/V = 800 000 / 40 000",
              "I = 20 A (with unit)",
              "P_loss = I²R = 20² × 6.0",
              "P_loss = 2400 W / 2.4 kW",
              "Percentage = (2400 / 800 000) × 100",
              "Percentage lost = 0.30% (allow 0.3%)",
            ],
            commonError: "Using P = VI with the 40 kV transmission voltage to find the cable loss — for cable loss you must use P_loss = I²R with the cable resistance.",
            guideRef: "Transformers and the National Grid",
            difficulty: "challenge",
            hints: [
              "First find the line current with I = P/V (use the 40 kV).",
              "Cable loss is P_loss = I²R (not P = VI).",
              "Percentage = (loss / total power) × 100.",
            ],
            solutions: [
              {
                label: "Three-step calculation",
                steps: [
                  "(a) I = P/V = 800 000 W / 40 000 V = 20 A",
                  "(b) P_loss = I²R = (20)² × 6.0 = 400 × 6.0 = 2400 W = 2.4 kW",
                  "(c) % lost = (2400 / 800 000) × 100 = 0.30%",
                ],
              },
            ],
          },
          {
            id: "phys-magnetism-bq4-08",
            question: "A transformer steps up 250 V to 10 000 V. The primary has 600 turns. (a) Calculate the number of turns on the secondary. (b) The transformer is ideal and the output power is 5.0 kW. Calculate the primary current and the secondary current. (c) Comment on how the currents compare and why.",
            marks: 7,
            modelAnswer:
              "(a) Ns = Np × (Vs/Vp) = 600 × (10 000/250) = 600 × 40 = 24 000 turns. (b) Output power = 5000 W. Secondary current Is = P/Vs = 5000/10 000 = 0.50 A. For an ideal transformer the input power equals the output power, so primary current Ip = P/Vp = 5000/250 = 20 A. (c) The primary current (20 A) is much larger than the secondary current (0.50 A) — it is 40 times larger. This is because the transformer steps the voltage up by a factor of 40, so the current is stepped down by the same factor (VpIp = VsIs), keeping the power the same.",
            markScheme: [
              "Ns = Np × Vs/Vp = 600 × (10 000/250)",
              "Ns = 24 000 turns",
              "Is = P/Vs = 5000/10 000 = 0.50 A",
              "Ip = P/Vp = 5000/250 = 20 A (or Ip = Is × Vs/Vp)",
              "Primary current is larger than secondary current",
              "Voltage stepped up ×40 → current stepped down ×40",
              "Power is conserved (VpIp = VsIs)",
            ],
            commonError: "Thinking the higher-voltage (secondary) side carries the higher current — in a step-up transformer the high-voltage side carries the SMALLER current.",
            guideRef: "Transformers and the National Grid",
            difficulty: "challenge",
            hints: [
              "Find Ns with Ns = Np × (Vs/Vp).",
              "Use P = VI on each side: Is = P/Vs and Ip = P/Vp.",
              "Compare the two currents and relate to the turns ratio (VpIp = VsIs).",
            ],
            solutions: [
              {
                label: "Turns then currents",
                steps: [
                  "(a) Ns = Np × (Vs/Vp) = 600 × (10 000/250) = 600 × 40 = 24 000 turns",
                  "(b) Is = P/Vs = 5000/10 000 = 0.50 A",
                  "Ip = P/Vp = 5000/250 = 20 A (check: VpIp = 250 × 20 = 5000 W = VsIs)",
                  "(c) Ip (20 A) is 40× larger than Is (0.50 A); voltage up ×40 → current down ×40",
                ],
              },
            ],
          },
          {
            id: "phys-magnetism-bq4-09",
            question: "Extension (beyond 4PH1): Compare Fleming's Left-Hand Rule and Fleming's Right-Hand Rule. State which rule applies to each of the motor effect and electromagnetic induction, and explain the difference in what is the 'cause' and what is the 'effect' in each case.",
            marks: 5,
            modelAnswer:
              "Fleming's Left-Hand Rule applies to the motor effect: a current in a conductor placed in a magnetic field experiences a force. Here the current (driven by an external supply) is the cause, and the resulting force/motion is the effect — electrical energy is converted to kinetic energy. Fleming's Right-Hand Rule applies to electromagnetic induction (generators): a conductor is moved through a magnetic field and an e.m.f./current is induced. Here the motion is the cause, and the induced current is the effect — kinetic energy is converted to electrical energy. In both rules the first finger is the Field and the thumb is the Motion, but in the left hand the second finger is the supplied current (cause) whereas in the right hand it is the induced current (effect). Different hands are needed because the causal roles of current and motion are swapped between the two situations.",
            markScheme: [
              "Left-Hand Rule → motor effect (force on a current-carrying conductor)",
              "Right-Hand Rule → electromagnetic induction (induced e.m.f./current)",
              "Motor: current is the cause, motion/force is the effect (electrical → kinetic)",
              "Induction: motion is the cause, induced current is the effect (kinetic → electrical)",
              "Comparison: in both rules first finger = field, second finger = current, thumb = motion / different hands are needed because the roles of current and motion are swapped",
            ],
            commonError: "Using the left hand for generators or the right hand for motors — the motor effect uses the LEFT hand, induction uses the RIGHT hand.",
            guideRef: "Electromagnetic Induction and the A.C. Generator",
            difficulty: "challenge",
            hints: [
              "Match each rule to motor (left) or generator (right).",
              "Identify cause and effect: current→motion vs motion→current.",
              "Explain why swapped causal roles need different hands.",
            ],
          },
          {
            id: "phys-magnetism-bq4-10",
            question: "A model wind turbine drives a small a.c. generator. (a) State three changes to the generator (not the wind speed) that would increase the peak output voltage. (b) The student then connects the output to an ideal step-up transformer with a turns ratio Np : Ns = 1 : 25. If the generator produces 12 V, calculate the transformer output voltage. (c) State one reason a real transformer is less than 100% efficient.",
            marks: 6,
            modelAnswer:
              "(a) Any three: increase the number of turns on the generator coil; use stronger magnets (greater flux density); rotate the coil faster (increase the speed of rotation); wind the coil on a soft-iron core / increase the coil area. (b) For the transformer Vs/Vp = Ns/Np = 25/1, so Vs = Vp × (Ns/Np) = 12 × 25 = 300 V. (c) Any one: resistance of the copper coils dissipates heat (I²R / 'copper losses'); the alternating magnetisation of the iron core wastes energy as heat (hysteresis); induced eddy currents in the core dissipate energy as heat (reduced by laminating the core); some flux leaks and does not link both coils.",
            markScheme: [
              "Change 1: increase the number of turns on the generator coil (accept stronger magnets / rotate faster / soft-iron core / larger coil area)",
              "Change 2: use stronger magnets / greater flux density (accept any second distinct valid change)",
              "Change 3: rotate the coil faster / wind on a soft-iron core / increase the coil area (accept any third distinct valid change)",
              "Transformer equation and substitution: Vs/Vp = Ns/Np so Vs = 12 × 25",
              "Vs = 300 V (with unit)",
              "One valid efficiency loss: resistance/heating in copper coils / hysteresis / eddy currents / flux leakage",
            ],
            commonError: "For (b), dividing by 25 instead of multiplying — a 1 : 25 step-up transformer multiplies the voltage by 25.",
            guideRef: "Transformers and the National Grid",
            difficulty: "core",
            hints: [
              "Generator e.m.f. depends on turns, field strength and rotation speed.",
              "Step-up by 1 : 25 means Vs = Vp × 25.",
              "Real transformers lose energy in the coils and core.",
            ],
            solutions: [
              {
                label: "Step-up transformer voltage",
                steps: [
                  "Vs/Vp = Ns/Np = 25/1 = 25",
                  "Vs = Vp × 25 = 12 V × 25",
                  "Vs = 300 V",
                ],
              },
            ],
          },
        ],
      },
    ],
  },
};
