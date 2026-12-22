import type { Topic } from "../types";

export const bioCoordination: Topic = {
  id: "bio-coordination",
  title: "Coordination & Response",
  subject: "biology",
  courseYear: 11,
  courseOrder: 11,
  icon: "🧠",
  blurb: "Nervous system, reflexes, hormones, homeostasis and plant tropisms.",
  intro:
    "Your body faces a constant challenge: the outside world changes every second, yet your internal environment must stay remarkably stable. The nervous system handles fast, precise responses — think of the reflex that pulls your hand from a hot surface before you even feel pain — while the hormonal system orchestrates slower, longer-lasting changes such as adjusting blood sugar after a meal. Together with homeostatic mechanisms that regulate body temperature and plant growth responses driven by auxin, this topic reveals how living organisms detect, process, and respond to signals at every scale.",

  guide: [
    {
      heading: "The Human Nervous System",
      body:
        "The nervous system is split into two divisions. The **central nervous system (CNS)** consists of the **brain** and the **spinal cord**; it is the site of coordination and decision-making. The **peripheral nervous system** is the network of nerves that carry signals between the CNS and the rest of the body.\n\nThree types of **neurone** (nerve cell) carry information:\n\n- **Sensory neurones** carry impulses *from* receptors (sense organs, skin) *to* the CNS.\n- **Relay neurones** (interneurones) sit entirely within the CNS, linking sensory and motor pathways.\n- **Motor neurones** carry impulses *from* the CNS *to* effectors (muscles or glands).\n\nAll neurones share the same basic structure: a cell body (with nucleus), **dendrites** that receive incoming signals, and an **axon** that transmits the impulse away. Many axons are wrapped in a **myelin sheath** — a fatty insulating layer that speeds transmission.\n\nA **stimulus** is any change in the environment (internal or external) that an organism detects. A **receptor** is a cell (or group of cells) that detects a stimulus and converts it into an electrical impulse. A **sense organ** is a group of receptor cells responding to a specific stimulus. The main human sense organs and their stimuli are:\n\n- **Eyes** — light.\n- **Ears** — sound (and position/balance).\n- **Nose** — chemicals in the air (smell).\n- **Tongue** — chemicals in food and drink (taste).\n- **Skin** — touch, pressure, temperature and pain.\n\n**Effectors** are the muscles (which contract) or glands (which secrete substances such as hormones, enzymes or sweat) that carry out the response.\n\nResponses can be **voluntary** (conscious, decided by the brain — e.g. picking up a pen) or **involuntary** (automatic, not under conscious control — e.g. a reflex, the heartbeat, peristalsis). Both use the same neurone types; the difference is whether the conscious brain makes the decision.",
      diagrams: [
        {
          caption: "Three types of neurone and their roles in the nervous system",
          svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 240" role="img" aria-label="Three neurones. The sensory neurone runs from a receptor to the CNS, with its cell body on a side branch. The relay neurone is short and lies wholly inside the CNS. The motor neurone has its cell body inside the CNS and a long axon running to an effector.">\n  <rect width="320" height="240" fill="#0f172a"/>\n  <!-- Sensory neurone: receptor to CNS, cell body on a side branch -->\n  <text x="10" y="18" fill="#38bdf8" font-size="11" font-weight="bold">Sensory neurone</text>\n  <rect x="262" y="34" width="50" height="30" rx="6" fill="#1e293b" stroke="#a78bfa" stroke-width="1.5" stroke-dasharray="4,3"/>\n  <text x="287" y="53" fill="#a78bfa" font-size="10" text-anchor="middle">CNS</text>\n  <circle cx="22" cy="49" r="9" fill="none" stroke="#34d399" stroke-width="2"/>\n  <text x="10" y="71" fill="#34d399" font-size="9">receptor</text>\n  <line x1="31" y1="49" x2="266" y2="49" stroke="#38bdf8" stroke-width="2.5"/>\n  <polygon points="84,44 95,49 84,54" fill="#38bdf8"/>\n  <polygon points="236,44 247,49 236,54" fill="#38bdf8"/>\n  <line x1="150" y1="49" x2="150" y2="36" stroke="#38bdf8" stroke-width="2"/>\n  <circle cx="150" cy="28" r="8" fill="#0f172a" stroke="#fbbf24" stroke-width="2"/>\n  <circle cx="150" cy="28" r="2.5" fill="#fbbf24"/>\n  <text x="163" y="25" fill="#fbbf24" font-size="9">cell body</text>\n  <!-- Relay neurone: wholly inside the CNS -->\n  <text x="10" y="98" fill="#38bdf8" font-size="11" font-weight="bold">Relay neurone</text>\n  <rect x="102" y="88" width="210" height="54" rx="6" fill="#1e293b" stroke="#a78bfa" stroke-width="1.5" stroke-dasharray="4,3"/>\n  <text x="110" y="101" fill="#a78bfa" font-size="10">CNS</text>\n  <path d="M 134 106 L 162 117 M 130 117 L 162 117 M 134 128 L 162 117" fill="none" stroke="#a78bfa" stroke-width="2"/>\n  <circle cx="170" cy="117" r="8" fill="#0f172a" stroke="#fbbf24" stroke-width="2"/>\n  <circle cx="170" cy="117" r="2.5" fill="#fbbf24"/>\n  <text x="170" y="137" fill="#fbbf24" font-size="9" text-anchor="middle">cell body</text>\n  <line x1="178" y1="117" x2="262" y2="117" stroke="#a78bfa" stroke-width="2.5"/>\n  <polygon points="214,112 225,117 214,122" fill="#a78bfa"/>\n  <path d="M 262 117 L 276 108 M 262 117 L 278 117 M 262 117 L 276 126" fill="none" stroke="#a78bfa" stroke-width="2"/>\n  <!-- Motor neurone: cell body inside the CNS, long axon to the effector -->\n  <text x="10" y="168" fill="#38bdf8" font-size="11" font-weight="bold">Motor neurone</text>\n  <rect x="8" y="176" width="78" height="56" rx="6" fill="#1e293b" stroke="#a78bfa" stroke-width="1.5" stroke-dasharray="4,3"/>\n  <text x="14" y="188" fill="#a78bfa" font-size="10">CNS</text>\n  <path d="M 30 194 L 47 204 M 24 204 L 47 204 M 30 214 L 47 204" fill="none" stroke="#fb7185" stroke-width="2"/>\n  <circle cx="55" cy="204" r="8" fill="#0f172a" stroke="#fbbf24" stroke-width="2"/>\n  <circle cx="55" cy="204" r="2.5" fill="#fbbf24"/>\n  <text x="55" y="226" fill="#fbbf24" font-size="9" text-anchor="middle">cell body</text>\n  <line x1="63" y1="204" x2="254" y2="204" stroke="#fb7185" stroke-width="2.5"/>\n  <polygon points="243,199 254,204 243,209" fill="#fb7185"/>\n  <rect x="98" y="199" width="38" height="10" rx="4" fill="#0f172a" stroke="#b7bce0" stroke-width="1.5"/>\n  <rect x="142" y="199" width="38" height="10" rx="4" fill="#0f172a" stroke="#b7bce0" stroke-width="1.5"/>\n  <rect x="186" y="199" width="38" height="10" rx="4" fill="#0f172a" stroke="#b7bce0" stroke-width="1.5"/>\n  <line x1="98" y1="204" x2="224" y2="204" stroke="#fb7185" stroke-width="2.5"/>\n  <text x="161" y="222" fill="#b7bce0" font-size="9" text-anchor="middle">axon in a myelin sheath</text>\n  <rect x="256" y="188" width="56" height="32" rx="6" fill="none" stroke="#34d399" stroke-width="2"/>\n  <text x="284" y="201" fill="#34d399" font-size="9" text-anchor="middle">effector</text>\n  <text x="284" y="213" fill="#34d399" font-size="9" text-anchor="middle">(muscle)</text>\n</svg>',
        },
      ],
      keyPoints: [
        "CNS = brain + spinal cord; peripheral nervous system = all other nerves.",
        "Sensory neurones carry impulses from receptors to the CNS.",
        "Relay neurones connect sensory and motor pathways inside the CNS.",
        "Motor neurones carry impulses from the CNS to effectors (muscles/glands).",
        "Myelin sheath insulates the axon and speeds up impulse transmission.",
        "Sense organs are groups of receptor cells: eyes (light), ears (sound), nose/tongue (chemicals), skin (touch, pressure, temperature, pain).",
        "Voluntary actions are consciously controlled by the brain; involuntary actions (e.g. reflexes) are automatic.",
      ],
      discovery: {
        problem:
          "If a nerve signal travels at up to 120 m/s in a myelinated axon but only ~1 m/s in an unmyelinated axon, estimate how much longer it would take a signal to travel the 1 m from your spinal cord to your foot without myelin. What does this suggest about the importance of myelination?",
        idea:
          "Without myelin: 1 m ÷ 1 m/s = 1 second. With myelin: 1 m ÷ 120 m/s ≈ 0.008 s. The myelin sheath allows saltatory conduction — the impulse 'jumps' between gaps (nodes of Ranvier), massively speeding transmission. This is why fast protective responses are possible.",
      },
      whyItWorks:
        "Myelin acts as an electrical insulator. Instead of the impulse regenerating along every point of the membrane, it jumps from one node of Ranvier to the next (saltatory conduction). Each jump covers a long stretch almost instantly, so overall speed scales with the distance between nodes rather than the density of ion channels.",
    },

    {
      heading: "Reflex Arcs",
      body:
        "A **reflex** is a rapid, automatic, involuntary response to a stimulus. Because the pathway bypasses conscious decision-making in the brain, it is faster and protective.\n\nThe **reflex arc** is the pathway taken by a nerve impulse during a reflex:\n\n**Stimulus → Receptor → Sensory neurone → Relay neurone (spinal cord) → Motor neurone → Effector → Response**\n\nExample — withdrawing a hand from a hot object:\n1. **Stimulus**: heat on the skin.\n2. **Receptor**: heat/pain receptors in the skin detect the stimulus.\n3. **Sensory neurone**: carries the impulse to the spinal cord (CNS).\n4. **Relay neurone**: synapses in the spinal cord link sensory to motor pathway.\n5. **Motor neurone**: carries impulse out of the spinal cord to the arm muscles.\n6. **Effector**: biceps muscle contracts.\n7. **Response**: hand is pulled away — before conscious awareness of pain.\n\nThe brain is informed (you feel pain) but the protective action occurs first. Reflexes protect the body from damage and free the brain for more complex tasks.\n\nA **synapse** is a tiny gap between two neurones. Transmission across a synapse is chemical:\n- An electrical impulse arrives at the **pre-synaptic** knob.\n- **Neurotransmitter** molecules are released into the synaptic cleft.\n- They diffuse across the gap and bind to receptors on the **post-synaptic** membrane.\n- This triggers a new impulse in the next neurone.",
      diagrams: [
        {
          caption: "The reflex arc — from stimulus to response",
          svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 200" role="img" aria-label="Reflex arc for touching a hot object: stimulus, receptor in the skin, sensory neurone to the spinal cord, relay neurone inside the spinal cord, motor neurone back out to the effector (a muscle), response.">\n  <rect width="320" height="200" fill="#0f172a"/>\n  <!-- Spinal cord with the relay neurone inside it -->\n  <rect x="206" y="26" width="106" height="138" rx="10" fill="#1e293b" stroke="#a78bfa" stroke-width="2"/>\n  <text x="259" y="42" fill="#a78bfa" font-size="10" font-weight="bold" text-anchor="middle">Spinal cord</text>\n  <line x1="232" y1="76" x2="232" y2="108" stroke="#a78bfa" stroke-width="3"/>\n  <polygon points="226,106 232,118 238,106" fill="#a78bfa"/>\n  <text x="244" y="94" fill="#eef0ff" font-size="10">4 Relay</text>\n  <text x="244" y="106" fill="#eef0ff" font-size="10">neurone</text>\n  <text x="240" y="74" fill="#fbbf24" font-size="9">synapse</text>\n  <text x="240" y="127" fill="#fbbf24" font-size="9">synapse</text>\n  <!-- Stimulus and receptor -->\n  <text x="8" y="20" fill="#b7bce0" font-size="10">1 Stimulus: hot object</text>\n  <line x1="46" y1="25" x2="46" y2="42" stroke="#b7bce0" stroke-width="2"/>\n  <polygon points="41,37 46,47 51,37" fill="#b7bce0"/>\n  <rect x="8" y="49" width="78" height="34" rx="6" fill="none" stroke="#34d399" stroke-width="2"/>\n  <text x="47" y="63" fill="#34d399" font-size="10" text-anchor="middle">2 Receptor</text>\n  <text x="47" y="76" fill="#34d399" font-size="9" text-anchor="middle">(in the skin)</text>\n  <!-- Sensory neurone: receptor to spinal cord -->\n  <line x1="87" y1="66" x2="228" y2="66" stroke="#38bdf8" stroke-width="2.5"/>\n  <polygon points="140,61 151,66 140,71" fill="#38bdf8"/>\n  <circle cx="229" cy="66" r="3.5" fill="#38bdf8"/>\n  <text x="146" y="55" fill="#38bdf8" font-size="10" text-anchor="middle">3 Sensory neurone</text>\n  <!-- Motor neurone: spinal cord to effector -->\n  <line x1="232" y1="128" x2="96" y2="128" stroke="#fb7185" stroke-width="2.5"/>\n  <circle cx="232" cy="128" r="3.5" fill="#fb7185"/>\n  <polygon points="98,123 87,128 98,133" fill="#fb7185"/>\n  <text x="146" y="145" fill="#fb7185" font-size="10" text-anchor="middle">5 Motor neurone</text>\n  <!-- Effector and response -->\n  <rect x="8" y="111" width="78" height="34" rx="6" fill="none" stroke="#fbbf24" stroke-width="2"/>\n  <text x="47" y="125" fill="#fbbf24" font-size="10" text-anchor="middle">6 Effector</text>\n  <text x="47" y="138" fill="#fbbf24" font-size="9" text-anchor="middle">(muscle)</text>\n  <line x1="46" y1="147" x2="46" y2="164" stroke="#b7bce0" stroke-width="2"/>\n  <polygon points="41,159 46,169 51,159" fill="#b7bce0"/>\n  <text x="8" y="182" fill="#b7bce0" font-size="10">7 Response: muscle contracts and pulls the hand away</text>\n</svg>',
        },
      ],
      keyPoints: [
        "Order: stimulus → receptor → sensory neurone → relay neurone → motor neurone → effector → response.",
        "Reflexes are fast because they bypass the conscious brain.",
        "The relay neurone is located in the spinal cord (or brain stem for cranial reflexes).",
        "Synapses use neurotransmitters that diffuse across the synaptic cleft to trigger the next neurone.",
        "Reflexes are protective — e.g. blinking, withdrawing from pain.",
      ],
      strategies: ["Draw the arc", "Trace the impulse step by step"],
      thinkDeeper:
        "Why can transmission only go in one direction across a synapse? Because neurotransmitter is only released from the pre-synaptic membrane and receptors only exist on the post-synaptic membrane. This one-way gate ensures coordinated, controlled signalling — no backward crosstalk.",
      whyItWorks:
        "Reflexes evolved because in the time it takes a sensory signal to reach the brain, be processed, and a decision sent back, tissue damage can occur. Going through the spinal cord gives a shorter route, fewer synapses and no time spent deciding, so the muscle starts to contract well before a conscious decision could be made.",
    },

    {
      heading: "The Eye and Pupil Reflex",
      body:
        "The **eye** is the sense organ for light. Key structures:\n\n- **Conjunctiva**: a thin, transparent protective membrane covering the front of the eye; kept moist by tear fluid.\n- **Cornea**: transparent layer at the front; provides most of the refraction (bending) of light.\n- **Sclera**: the tough, white outer layer; protects the eye and maintains its shape (the cornea is the transparent front part of the sclera).\n- **Iris**: the coloured ring of muscle surrounding the **pupil** (the gap that lets light in); it controls how much light enters.\n- **Lens**: a flexible, transparent structure behind the iris that fine-tunes focus by changing shape.\n- **Choroid**: the dark, pigmented layer behind the retina; it is rich in blood vessels (supplying the eye) and absorbs stray light to prevent internal reflection.\n- **Retina**: the light-sensitive layer at the back; contains **rod cells** (dim light, black-and-white vision) and **cone cells** (colour vision, need bright light).\n- **Fovea** (yellow spot): a small pit on the retina directly behind the lens, packed with cones; the region of sharpest, most detailed vision.\n- **Blind spot** (optic disc): the point where the optic nerve leaves the retina; it has no receptor cells, so light landing here is not detected.\n- **Optic nerve**: carries impulses from the retina to the brain, where the image is interpreted.\n- **Ciliary muscles** and **suspensory ligaments** control lens shape during accommodation.\n\n**Pupil reflex** (response to light intensity — antagonistic muscles):\n\n| Condition | Circular muscles | Radial muscles | Pupil |\n|-----------|-----------------|----------------|-------|\n| Bright light | Contract | Relax | Constricts (smaller) |\n| Dim light | Relax | Contract | Dilates (larger) |\n\nThis is a reflex — it happens automatically and protects the retina from intense light.\n\n**Accommodation** — focusing on objects at different distances:\n\n- **Near object**: ciliary muscles **contract** → suspensory ligaments go **slack** → lens becomes **fat/more curved** → greater refraction → focused image on retina.\n- **Distant object**: ciliary muscles **relax** → suspensory ligaments go **taut** → lens becomes **thin/flat** → less refraction → focused image on retina.",
      diagrams: [
        {
          caption: "Cross-section of the human eye with key structures labelled",
          svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 224" role="img" aria-label="Side view of the human eye. At the front are the cornea, then the iris with a gap in it called the pupil, then the lens. Suspensory ligaments join the lens to the ciliary muscle. The wall has three layers: sclera outside, choroid, then retina inside. The fovea is on the retina straight behind the lens. The blind spot is where the optic nerve leaves the eye.">\n  <rect width="320" height="224" fill="#0f172a"/>\n  <!-- Sclera (outer wall) and cornea (clear front) -->\n  <path d="M 97.5 73 A 78 78 0 1 1 97.5 151" fill="#1e293b" stroke="#e2e8f0" stroke-width="4"/>\n  <path d="M 97.5 73 Q 50.5 112 97.5 151" fill="#1e293b" stroke="#38bdf8" stroke-width="3.5"/>\n  <!-- Choroid, then retina -->\n  <path d="M 119.7 54.1 A 73.5 73.5 0 1 1 119.7 169.9" fill="none" stroke="#f97316" stroke-width="3"/>\n  <path d="M 139.2 48 A 69 69 0 1 1 139.2 176" fill="none" stroke="#34d399" stroke-width="3.5"/>\n  <!-- Optic nerve leaving at the blind spot -->\n  <line x1="227" y1="137.3" x2="294" y2="158.5" stroke="#fb7185" stroke-width="11"/>\n  <circle cx="229" cy="138" r="4" fill="#0f172a" stroke="#eef0ff" stroke-width="1.5"/>\n  <!-- Fovea, straight behind the lens -->\n  <circle cx="233.5" cy="112" r="4" fill="#fbbf24"/>\n  <!-- Ciliary muscle and suspensory ligaments, top and bottom -->\n  <ellipse cx="111" cy="63" rx="8" ry="6" fill="#f472b6"/>\n  <ellipse cx="111" cy="161" rx="8" ry="6" fill="#f472b6"/>\n  <path d="M 109 69 L 114 88 M 115 68 L 120 87 M 109 155 L 114 136 M 115 156 L 120 137" fill="none" stroke="#eef0ff" stroke-width="1.5"/>\n  <!-- Lens -->\n  <ellipse cx="118" cy="112" rx="11" ry="25" fill="#fbbf24" fill-opacity="0.2" stroke="#fbbf24" stroke-width="2"/>\n  <!-- Iris, with the pupil as the gap -->\n  <line x1="100" y1="77" x2="101" y2="99" stroke="#a78bfa" stroke-width="5"/>\n  <line x1="100" y1="147" x2="101" y2="125" stroke="#a78bfa" stroke-width="5"/>\n  <!-- Labels: front of the eye -->\n  <text x="4" y="24" fill="#f472b6" font-size="10">ciliary muscle</text>\n  <line x1="70" y1="23" x2="107" y2="60" stroke="#f472b6" stroke-width="1"/>\n  <text x="4" y="86" fill="#38bdf8" font-size="10">cornea</text>\n  <line x1="37" y1="84" x2="77" y2="96" stroke="#38bdf8" stroke-width="1"/>\n  <text x="4" y="115" fill="#eef0ff" font-size="10">pupil</text>\n  <line x1="28" y1="112" x2="101" y2="112" stroke="#eef0ff" stroke-width="1"/>\n  <text x="4" y="143" fill="#a78bfa" font-size="10">iris</text>\n  <line x1="21" y1="140" x2="100" y2="135" stroke="#a78bfa" stroke-width="1"/>\n  <text x="142" y="115" fill="#fbbf24" font-size="10">lens</text>\n  <line x1="139" y1="112" x2="122" y2="112" stroke="#fbbf24" stroke-width="1"/>\n  <text x="96" y="214" fill="#eef0ff" font-size="10">suspensory ligament</text>\n  <line x1="140" y1="204" x2="118" y2="147" stroke="#eef0ff" stroke-width="1"/>\n  <!-- Labels: back of the eye -->\n  <text x="258" y="36" fill="#e2e8f0" font-size="10">sclera</text>\n  <line x1="256" y1="34" x2="221" y2="56" stroke="#e2e8f0" stroke-width="1"/>\n  <text x="258" y="61" fill="#f97316" font-size="10">choroid</text>\n  <line x1="256" y1="58" x2="228" y2="73" stroke="#f97316" stroke-width="1"/>\n  <text x="258" y="86" fill="#34d399" font-size="10">retina</text>\n  <line x1="256" y1="83" x2="232" y2="94" stroke="#34d399" stroke-width="1"/>\n  <text x="258" y="110" fill="#fbbf24" font-size="10">fovea</text>\n  <line x1="256" y1="107" x2="236" y2="112" stroke="#fbbf24" stroke-width="1"/>\n  <text x="258" y="133" fill="#eef0ff" font-size="10">blind spot</text>\n  <line x1="256" y1="131" x2="232" y2="137" stroke="#eef0ff" stroke-width="1"/>\n  <text x="258" y="184" fill="#fb7185" font-size="10">optic nerve</text>\n  <line x1="280" y1="174" x2="276" y2="157" stroke="#fb7185" stroke-width="1"/>\n</svg>',
        },
      ],
      keyPoints: [
        "Cornea provides most refraction; lens fine-tunes focus.",
        "Iris has circular and radial muscles — antagonistic pair — to control pupil size.",
        "In bright light pupil constricts; in dim light pupil dilates.",
        "Accommodation: near object → ciliary muscles contract → lens fat; distant object → ciliary muscles relax → lens thin.",
        "Rod cells detect dim light; cone cells detect colour in bright light; cones are concentrated at the fovea (sharpest vision).",
        "Sclera = tough white protective layer; choroid = dark layer that absorbs stray light and supplies blood; conjunctiva = thin protective front membrane.",
        "Blind spot (optic disc) = where the optic nerve leaves the eye; it has no receptor cells, so no image forms there.",
      ],
      discovery: {
        problem:
          "When you step into a brightly lit room from darkness, you momentarily see a blinding white. A few seconds later your vision is comfortable. What two separate mechanisms are responsible for this rapid adjustment?",
        idea:
          "First (within a fraction of a second), the **pupil reflex** constricts the pupil — circular iris muscles contract, reducing light entry immediately. Second (over seconds), the retina undergoes **light adaptation**: rod cells (highly sensitive) become bleached/less responsive and cone cells (less sensitive) take over. Both mechanisms protect and adapt the eye to the new light level.",
      },
      strategies: ["Antagonistic pairs: one contracts, the other relaxes", "Near = fat lens (more refraction needed)"],
      whyItWorks:
        "Antagonistic muscles work in opposition because a muscle can only pull, not push. To return to the original position, a second muscle must pull in the opposite direction. In the iris, circular muscles reduce pupil diameter and radial muscles increase it, so in the pupil reflex one set contracts while the other relaxes.",
    },

    {
      heading: "Hormonal Control and Blood Glucose Regulation",
      body:
        "**Hormones** are chemical messengers secreted by **endocrine glands** directly into the blood. They travel to **target organs** where they produce a response. Effects are slower and longer-lasting than nerve impulses.\n\nKey hormones in this section (4BI1 names adrenaline and insulin; glucagon is extra, but it completes the story):\n\n- **Adrenaline** (secreted by the adrenal glands, above the kidneys): the 'fight or flight' hormone. Effects: increases heart rate, dilates pupils, diverts blood to muscles, raises blood glucose, prepares the body for emergency action.\n- **Insulin** (secreted by the **pancreas**): released when blood glucose rises. Causes liver and muscle cells to convert glucose → glycogen (**glycogenesis**); glucose uptake by cells increases. Blood glucose falls back to normal.\n- **Glucagon** (secreted by the **pancreas**): released when blood glucose falls. Causes liver to convert glycogen → glucose (**glycogenolysis**) and release it into the blood. Blood glucose rises back to normal.\n\n**Blood glucose regulation — negative feedback:**\n\nIf blood glucose **rises** (e.g. after a meal): pancreas secretes **insulin** → blood glucose falls → less insulin secreted.\n\nIf blood glucose **falls** (e.g. during exercise): pancreas secretes **glucagon** → blood glucose rises → less glucagon secreted.\n\nThis is **negative feedback**: the response opposes the initial change and restores the set point. It is a fundamental principle of **homeostasis** (maintaining a constant internal environment).\n\nIn **Type 1 diabetes**, the pancreas cannot produce insulin; blood glucose rises dangerously. Management involves monitoring glucose and injecting insulin. In **Type 2 diabetes**, cells become less responsive to insulin.",
      keyPoints: [
        "Hormones are chemical messengers carried in the blood to target organs.",
        "Insulin: released when blood glucose is high; promotes glycogen storage; lowers glucose.",
        "Glucagon: released when blood glucose is low; promotes glycogen breakdown; raises glucose.",
        "Negative feedback: the response counters the change and restores the normal level.",
        "Adrenaline prepares the body for emergency — increases heart rate, raises blood glucose.",
      ],
      discovery: {
        problem:
          "A student eats a large sugary meal at noon. Draw a sketch graph showing how blood glucose might change from noon to 2 pm, and annotate when insulin and glucagon would be secreted. What would happen to a Type 1 diabetic who ate the same meal without injecting insulin?",
        idea:
          "Blood glucose rises steeply after the meal (peak ~30-60 min). Insulin is secreted as it rises, causing glucose to be absorbed into cells/stored as glycogen, so blood glucose falls back to the normal range (about 5 mmol/dm³) by ~2 pm. Glucagon would be secreted if it dipped below normal. A Type 1 diabetic without insulin would show persistently high blood glucose (hyperglycaemia) because cells cannot take up glucose without insulin — glucose spills into urine and cells are starved despite high blood levels.",
      },
      whyItWorks:
        "Negative feedback is stable because the corrective response is proportional to the deviation from the set point. As the error shrinks (blood glucose approaches normal), the stimulus for correction also shrinks, so any overshoot is small and the level stays close to the set point. Engineers use the same idea in a proportional controller.",
      thinkDeeper:
        "Adrenaline also raises blood glucose. Why would it be counterproductive for the body to release insulin at the same time as adrenaline? During 'fight or flight', you need maximum blood glucose available to muscles and brain — any insulin response would counteract this. The adrenal signal actually suppresses insulin release temporarily, illustrating that hormone systems have override mechanisms.",
      strategies: ["Negative feedback loop diagram", "Track insulin/glucagon relative to glucose level"],
    },

    {
      heading: "Homeostasis: Temperature Control",
      body:
        "**Homeostasis** is the maintenance of a constant internal environment despite external changes. The body's core temperature is maintained at approximately **37 °C** — the optimum for enzyme activity.\n\n**When the body is too hot** (temperature rises above set point):\n\n- **Sweating**: sweat glands secrete water onto the skin surface; water evaporates, removing heat (latent heat of vaporisation).\n- **Vasodilation**: blood vessels near the skin surface widen → more blood flows near the surface → heat is lost to the environment by radiation and conduction.\n- Body hairs lie flat (erector muscles relax) → reduced insulating air layer.\n\n**When the body is too cold** (temperature falls below set point):\n\n- **Shivering**: rapid involuntary muscle contractions generate heat through respiration.\n- **Vasoconstriction**: blood vessels near the skin surface narrow → less blood near surface → less heat lost.\n- Body hairs stand on end (erector muscles contract) → trapped air layer insulates skin.\n- Metabolic rate increases.\n\nAll these mechanisms form **negative feedback loops**: deviation from 37 °C triggers corrective responses that return temperature toward the set point. The **hypothalamus** in the brain acts as the thermostat — it detects blood temperature and coordinates the responses.",
      diagrams: [
        {
          caption: "Skin responses to hot and cold — vasodilation and vasoconstriction",
          svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 204" role="img" aria-label="Two drawings of the same patch of skin. Too hot: the arteriole is wide (vasodilation), more blood flows through the capillaries near the surface, sweat evaporates, hairs lie flat and more heat is lost. Too cold: the arteriole is narrow (vasoconstriction), less blood flows through the capillaries, hairs stand upright and less heat is lost. The capillaries are at the same depth in both drawings.">\n  <rect width="320" height="204" fill="#0f172a"/>\n  <!-- TOO HOT -->\n  <rect x="4" y="4" width="153" height="172" rx="8" fill="#1e293b"/>\n  <text x="12" y="19" fill="#fb7185" font-size="11" font-weight="bold">TOO HOT</text>\n  <line x1="12" y1="62" x2="149" y2="62" stroke="#a78bfa" stroke-width="4"/>\n  <text x="149" y="75" fill="#c4b5fd" font-size="9" text-anchor="end">skin surface</text>\n  <line x1="28" y1="56" x2="28" y2="35" stroke="#fbbf24" stroke-width="3.5"/>\n  <polygon points="22,36 28,26 34,36" fill="#fbbf24"/>\n  <line x1="56" y1="56" x2="56" y2="35" stroke="#fbbf24" stroke-width="3.5"/>\n  <polygon points="50,36 56,26 62,36" fill="#fbbf24"/>\n  <line x1="84" y1="56" x2="84" y2="35" stroke="#fbbf24" stroke-width="3.5"/>\n  <polygon points="78,36 84,26 90,36" fill="#fbbf24"/>\n  <text x="93" y="34" fill="#fbbf24" font-size="9">more heat lost</text>\n  <ellipse cx="42" cy="56" rx="4" ry="4.5" fill="#38bdf8"/>\n  <ellipse cx="70" cy="56" rx="4" ry="4.5" fill="#38bdf8"/>\n  <path d="M 102 60 L 120 55 M 122 60 L 140 55" fill="none" stroke="#eef0ff" stroke-width="1.5"/>\n  <path d="M 26 98 L 26 86 Q 26 78 34 78 L 64 78 Q 72 78 72 86 L 72 124" fill="none" stroke="#fb7185" stroke-width="3.5"/>\n  <line x1="26" y1="124" x2="26" y2="96" stroke="#fb7185" stroke-width="13"/>\n  <polygon points="34,74 42,78 34,82" fill="#ffffff"/>\n  <polygon points="46,74 54,78 46,82" fill="#ffffff"/>\n  <polygon points="58,74 66,78 58,82" fill="#ffffff"/>\n  <text x="82" y="98" fill="#fda4af" font-size="9">capillaries</text>\n  <line x1="81" y1="94" x2="73.5" y2="89" stroke="#fda4af" stroke-width="1"/>\n  <text x="82" y="121" fill="#fda4af" font-size="9">arteriole</text>\n  <line x1="81" y1="117" x2="28" y2="110" stroke="#fda4af" stroke-width="1"/>\n  <text x="12" y="142" fill="#eef0ff" font-size="9">arteriole wide = vasodilation</text>\n  <text x="12" y="154" fill="#eef0ff" font-size="9">more blood near the surface</text>\n  <text x="12" y="166" fill="#eef0ff" font-size="9">sweat evaporates; hairs flat</text>\n  <!-- TOO COLD -->\n  <rect x="163" y="4" width="153" height="172" rx="8" fill="#1e293b"/>\n  <text x="171" y="19" fill="#38bdf8" font-size="11" font-weight="bold">TOO COLD</text>\n  <line x1="171" y1="62" x2="308" y2="62" stroke="#a78bfa" stroke-width="4"/>\n  <text x="308" y="75" fill="#c4b5fd" font-size="9" text-anchor="end">skin surface</text>\n  <line x1="215" y1="56" x2="215" y2="42" stroke="#fbbf24" stroke-width="1.5"/>\n  <polygon points="211,43 215,36 219,43" fill="#fbbf24"/>\n  <text x="252" y="34" fill="#fbbf24" font-size="9">less heat lost</text>\n  <path d="M 267 60 L 271 40 M 287 60 L 291 40" fill="none" stroke="#eef0ff" stroke-width="1.5"/>\n  <path d="M 185 98 L 185 86 Q 185 78 193 78 L 223 78 Q 231 78 231 86 L 231 124" fill="none" stroke="#fb7185" stroke-width="3.5"/>\n  <line x1="185" y1="124" x2="185" y2="96" stroke="#fb7185" stroke-width="5"/>\n  <polygon points="205,74 213,78 205,82" fill="#ffffff"/>\n  <text x="241" y="98" fill="#fda4af" font-size="9">capillaries</text>\n  <line x1="240" y1="94" x2="232.5" y2="89" stroke="#fda4af" stroke-width="1"/>\n  <text x="241" y="121" fill="#fda4af" font-size="9">arteriole</text>\n  <line x1="240" y1="117" x2="187" y2="110" stroke="#fda4af" stroke-width="1"/>\n  <text x="171" y="142" fill="#eef0ff" font-size="8.6">arteriole narrow = vasoconstriction</text>\n  <text x="171" y="154" fill="#eef0ff" font-size="9">less blood near the surface</text>\n  <text x="171" y="166" fill="#eef0ff" font-size="9">little sweat; hairs upright</text>\n  <text x="160" y="193" fill="#34d399" font-size="10" font-weight="bold" text-anchor="middle">Both: negative feedback → back to 37 °C</text>\n</svg>',
        },
      ],
      keyPoints: [
        "Hypothalamus detects blood temperature and coordinates homeostatic responses.",
        "Too hot: sweating (evaporative cooling) and vasodilation increase heat loss.",
        "Too cold: shivering (muscular heat) and vasoconstriction reduce heat loss.",
        "Body hair position changes the insulating air layer above skin.",
        "All responses are negative feedback — they oppose the change and restore 37 °C.",
      ],
      strategies: ["Negative feedback: always opposes the change", "Vasodilation = wider vessel = more heat loss"],
    },

    {
      heading: "Nervous vs Hormonal Control and Plant Tropisms",
      body:
        "**Comparison of nervous and hormonal control:**\n\n| Feature | Nervous | Hormonal |\n|---------|---------|----------|\n| Speed | Fast (milliseconds) | Slow (seconds to hours) |\n| Transmission | Electrical impulse along neurones | Chemical in blood |\n| Duration | Short-lived | Long-lasting |\n| Target | Specific effector | All target organs with receptors |\n| Examples | Reflex, muscle contraction | Blood glucose, puberty |\n\n**Plant tropisms** — growth responses to directional stimuli:\n\n- **Phototropism**: growth response to light.\n  - Shoots: positively phototropic (grow *towards* light).\n  - Roots: negatively phototropic (grow *away from* light).\n- **Gravitropism (geotropism)**: growth response to gravity.\n  - Roots: positively gravitropic (grow *downward*, with gravity).\n  - Shoots: negatively gravitropic (grow *upward*, against gravity).\n\n**The role of auxin:**\n\nAuxin (IAA) is a plant hormone produced at the tip of shoots. It diffuses down the shoot and promotes cell elongation.\n\nIn a shoot lit from one side:\n- Auxin migrates to the *shaded* side.\n- Higher auxin concentration on shaded side → greater cell elongation there.\n- Unequal growth causes the shoot to **bend towards the light** (positive phototropism).\n\nIn roots, auxin has the *opposite* effect at high concentrations — it *inhibits* elongation. So auxin accumulating on the lower side of a horizontal root *inhibits* growth there → root bends downward (positive gravitropism).\n\n**Commercial uses of auxins (extra, not required by 4BI1):**\n\n- **Rooting powder**: synthetic auxin applied to the cut end of a stem cutting stimulates the rapid growth of new (adventitious) roots, so the cutting establishes itself as a new plant. This lets growers clone many copies of a desirable plant quickly.\n- **Selective weedkillers (herbicides)** such as 2,4-D: synthetic auxins sprayed at high concentration. Broad-leaved weeds (dicots) are far more sensitive than narrow-leaved crops and grasses (monocots); the weeds are forced into uncontrolled, abnormal growth and die, while the crop/lawn is left largely unharmed.",
      keyPoints: [
        "Nervous: fast, electrical, short-lived, precise target. Hormonal: slow, chemical in blood, long-lasting, widespread.",
        "Phototropism: shoots grow towards light (positive); role of auxin redistribution.",
        "Gravitropism: roots grow downwards with gravity (positive); shoots grow upwards (negative).",
        "Auxin promotes cell elongation in shoots; high auxin inhibits elongation in roots.",
        "Unequal auxin distribution → unequal growth → bending of plant organ.",
        "Commercial uses of synthetic auxin: rooting powder (promotes roots on cuttings) and selective weedkillers (kill broad-leaved weeds, spare grasses).",
      ],
      discovery: {
        problem:
          "A student removes the tip of a seedling shoot and replaces it off-centre on one side. The shoot then bends toward the side that has no tip. Explain why, using your knowledge of auxin.",
        idea:
          "Auxin is produced in the shoot tip. With the tip placed off-centre, auxin diffuses down predominantly on the side where the tip is located. That side elongates faster than the other. The shoot bends away from the side with more auxin — i.e. towards the tipless side. This demonstrates that auxin causes bending by promoting unequal cell elongation, not by pulling the shoot.",
      },
      whyItWorks:
        "Auxin makes cells pump H⁺ ions out into their cell walls (acid growth theory), loosening cross-links between cellulose microfibrils and allowing cells to absorb water and expand. Because cell division is roughly equal on both sides, it is this differential *elongation* — not cell division — that produces directional bending.",
      strategies: ["Draw shaded/lit shoot, mark auxin distribution, predict bending direction"],
      thinkDeeper:
        "Weed killers like 2,4-D are synthetic auxins. At high concentrations they cause uncontrolled, disorganised growth in broad-leaved plants (dicots), killing them. Narrow-leaved grasses (monocots) are much less sensitive. How does this make 2,4-D useful as a selective herbicide on lawns?",
    },
    {
      heading: "Excretion, the Kidney Nephron & ADH Osmoregulation (2.70–2.71 & Triple 2.72B–2.79B)",
      discovery: {
        problem: "Every day your glomeruli filter ~180 litres of fluid out of your blood, including all your blood glucose — yet you only produce ~1.5 litres of urine and healthy urine contains ZERO glucose. Where did the other 178.5 litres of water and 100% of the glucose go?",
        idea: "Small molecules (water, glucose, urea, ions) are squeezed into **Bowman's capsule** by high-pressure **ultrafiltration**, leaving blood cells and plasma proteins behind. Immediately in the **proximal convoluted tubule (PCT)**, **100% of the glucose** is reclaimed by **active transport** (packed with mitochondria). Most of the water follows by osmosis along the tubule (PCT and **loop of Henle**), and the final amount is fine-tuned in the **collecting duct** by the pituitary hormone **ADH**."
      },
      body: `**1. Excretion in Plants and Humans (Edexcel 2.70–2.71)**
- **Excretion** is the removal of toxic metabolic waste products made by chemical reactions inside cells (never confuse with *egestion* of undigested fibre in faeces).
- **Flowering plants (2.70):** excrete **oxygen** (waste from photosynthesis in daylight) and **carbon dioxide** (waste from aerobic respiration day and night) by diffusion out through **stomata**.
- **Human organs of excretion (2.71):** **Lungs** excrete CO₂ and water vapour; **Kidneys** excrete **urea**, excess water, and excess mineral ions (as urine); **Skin** excretes sweat containing water, salts/ions, and traces of urea.

**2. The Urinary System & Structure of the Nephron (Triple 2.72B–2.77B)**
- **Urinary pathway:** Renal artery (oxygenated blood high in urea) → **Kidney** → **Ureter** (carries urine to bladder) → **Bladder** (stores urine) → **Urethra** (releases urine outside); cleaned blood leaves via the **renal vein**.
- Each kidney contains ~1 million microscopic filtering units called **nephrons**:
  - **Ultrafiltration (Glomerulus → Bowman's capsule, 2.75B):** The afferent arteriole entering the glomerulus is wider than the efferent vessel leaving it, creating **high hydrostatic blood pressure**. This forces small molecules — **water, glucose, urea, and mineral ions** — through the capillary wall and basement membrane into Bowman's capsule as **glomerular filtrate**. **Red/white blood cells and large plasma proteins** are too big to pass through.
  - **Selective Reabsorption of Glucose (Proximal Convoluted Tubule, 2.77B):** **All (100%) of the glucose** (plus needed amino acids) is pumped back into the peritubular capillaries at the **PCT** by **active transport** against its concentration gradient, powered by ATP from abundant mitochondria. *(Glucose in urine can be a sign of untreated diabetes: there is more glucose in the filtrate than the PCT can reabsorb.)*
  - **Water & Ion Reabsorption (Loop of Henle & Collecting Duct, 2.76B & 2.79B):** The loop of Henle establishes a salty medulla gradient for osmosis, and the **collecting duct** reabsorbs regulated amounts of water. Final **urine** leaving for the ureter contains **water, urea, and excess ions** (zero protein, zero glucose).

**3. Osmoregulation by ADH Negative Feedback (Triple 2.78B & 2.95B)**
- **Osmoregulation** maintains constant blood water potential so cells neither lyse nor crenate.
- **Dehydrated / heavy sweating / salty meal (low blood water content):** Osmoreceptors in the **hypothalamus** detect concentrated blood → stimulate the **pituitary gland** to secrete **MORE ADH** (antidiuretic hormone) into the blood → ADH makes **collecting duct walls MORE permeable** to water → **more water is reabsorbed** into blood by osmosis → **small volume of concentrated** (dark yellow) urine.
- **Over-hydrated (high blood water content):** Hypothalamus detects dilute blood → pituitary releases **LESS ADH** → collecting duct becomes **LESS permeable** → less water reabsorbed → **large volume of dilute** (pale) urine.

**4. Hormones: 2.94 (all students) and 2.95B (Triple only)**
- Alongside **Adrenaline** (adrenal glands: raises heart/breathing rate and glycogenolysis for fight-or-flight), **Insulin** (pancreas: converts blood glucose → glycogen in liver/muscles), **Testosterone** (testes), **Oestrogen** (ovaries: repairs uterus lining, inhibits FSH, stimulates LH surge), and **Progesterone** (corpus luteum/placenta: maintains uterus lining), Triple Paper 2 also examines pituitary **FSH** (matures ovarian follicle + stimulates oestrogen), **LH** (triggers ovulation at day 14), and **ADH**.`,
      diagrams: [
        {
          caption: "Edexcel 4BI1 Nephron: high-pressure ultrafiltration, 100% glucose selective reabsorption at the PCT, and ADH control at the collecting duct",
          svg: `<svg viewBox="0 0 340 314" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="A nephron. Blood enters the glomerulus by a wide vessel and leaves by a narrower one. The glomerulus sits in the cup-shaped Bowman's capsule, which leads into the proximal convoluted tubule, the loop of Henle, the distal convoluted tubule and the collecting duct. All the glucose returns to the blood from the proximal convoluted tubule. Water returns to the blood from the collecting duct, more of it when there is more ADH.">
  <rect width="340" height="314" fill="#0f172a"/>
  <!-- Bowman's capsule -->
  <path d="M 45.3 58.1 A 26 26 0 0 1 87.2 71.7" fill="none" stroke="#38bdf8" stroke-width="3.5"/>
  <path d="M 45.3 97.9 A 26 26 0 0 0 87.2 84.3" fill="none" stroke="#38bdf8" stroke-width="3.5"/>
  <!-- Wide vessel in, glomerulus, narrow vessel out -->
  <line x1="4" y1="66" x2="50" y2="72" stroke="#fb7185" stroke-width="9"/>
  <line x1="50" y1="86" x2="4" y2="92" stroke="#fb7185" stroke-width="4"/>
  <path d="M 49 72 C 72 56, 82 70, 66 75 S 58 88, 72 83 S 74 99, 60 91 L 49 86" fill="none" stroke="#fb7185" stroke-width="4"/>
  <text x="4" y="55" fill="#fda4af" font-size="9">blood in</text>
  <text x="4" y="107" fill="#fda4af" font-size="9">blood out</text>
  <!-- Tubules and collecting duct -->
  <path d="M 87 78 C 96 54, 106 54, 112 78 S 128 102, 134 78 S 150 54, 158 78" fill="none" stroke="#fbbf24" stroke-width="8"/>
  <path d="M 158 76 L 158 178 Q 158 198 173 198 Q 188 198 188 178 L 188 76" fill="none" stroke="#38bdf8" stroke-width="7"/>
  <path d="M 188 78 C 196 54, 206 54, 212 78 S 228 102, 234 78 S 250 62, 264 70" fill="none" stroke="#fb923c" stroke-width="8"/>
  <line x1="268" y1="52" x2="268" y2="202" stroke="#a78bfa" stroke-width="12"/>
  <polygon points="258,200 268,218 278,200" fill="#a78bfa"/>
  <!-- What goes back into the blood -->
  <line x1="123" y1="92" x2="123" y2="112" stroke="#34d399" stroke-width="3"/>
  <polygon points="117,110 123,121 129,110" fill="#34d399"/>
  <text x="123" y="133" fill="#34d399" font-size="9" text-anchor="middle">glucose</text>
  <line x1="262" y1="132" x2="238" y2="132" stroke="#7dd3fc" stroke-width="3"/>
  <polygon points="240,126 229,132 240,138" fill="#7dd3fc"/>
  <line x1="262" y1="164" x2="238" y2="164" stroke="#7dd3fc" stroke-width="3"/>
  <polygon points="240,158 229,164 240,170" fill="#7dd3fc"/>
  <text x="242" y="151" fill="#7dd3fc" font-size="9" text-anchor="middle">water</text>
  <!-- Names -->
  <text x="4" y="16" fill="#fda4af" font-size="10">1 glomerulus</text>
  <line x1="44" y1="20" x2="64" y2="63" stroke="#fda4af" stroke-width="1"/>
  <text x="4" y="150" fill="#38bdf8" font-size="10">2 Bowman's capsule</text>
  <line x1="62" y1="140" x2="64" y2="106" stroke="#38bdf8" stroke-width="1"/>
  <text x="120" y="29" fill="#fbbf24" font-size="9.5" text-anchor="middle">3 proximal convoluted</text>
  <text x="120" y="41" fill="#fbbf24" font-size="9.5" text-anchor="middle">tubule (PCT)</text>
  <text x="173" y="216" fill="#38bdf8" font-size="10" text-anchor="middle">4 loop of Henle</text>
  <text x="224" y="29" fill="#fb923c" font-size="9.5" text-anchor="middle">5 distal convoluted</text>
  <text x="224" y="41" fill="#fb923c" font-size="9.5" text-anchor="middle">tubule</text>
  <text x="279" y="96" fill="#c4b5fd" font-size="10">6 collecting</text>
  <text x="279" y="108" fill="#c4b5fd" font-size="10">duct</text>
  <text x="282" y="213" fill="#fde68a" font-size="10">urine</text>
  <!-- What happens where -->
  <text x="6" y="238" fill="#eef0ff" font-size="9.5">1 to 2 Ultrafiltration: high pressure forces water, glucose, urea and</text>
  <text x="6" y="250" fill="#eef0ff" font-size="9.5">ions out of the blood. Blood cells and proteins stay in the blood.</text>
  <text x="6" y="264" fill="#eef0ff" font-size="9.5">3 All the glucose goes back into the blood by active transport.</text>
  <text x="6" y="278" fill="#eef0ff" font-size="9.5">6 More ADH makes the duct wall more permeable, so more water</text>
  <text x="6" y="290" fill="#eef0ff" font-size="9.5">goes back into the blood: a small volume of concentrated urine.</text>
  <text x="6" y="304" fill="#eef0ff" font-size="9.5">Urine is water, urea and ions. It flows to the ureter, then the bladder.</text>
</svg>`
        }
      ],
      keyPoints: [
        "Excretory organs: lungs (CO₂, H₂O), kidneys (urea, excess H₂O, ions), skin (sweat); leaves excrete O₂ and CO₂ via stomata.",
        "Ultrafiltration at the glomerulus/Bowman's capsule uses high blood pressure to filter water, glucose, urea, and ions while retaining blood cells and proteins.",
        "Selective reabsorption at the proximal convoluted tubule (PCT) reclaims 100% of glucose into blood via active transport.",
        "ADH from the pituitary gland increases collecting duct permeability so more water is reabsorbed into blood by osmosis.",
        "Eye accommodation (2.92): NEAR object = Ciliary muscles Contract, Suspensory ligaments Slacken, Lens fattens (more convex); DISTANT = Ciliary Relax, Suspensory taut, Lens thinner."
      ],
      whyItWorks: "Filtering almost everything small out at the glomerulus and selectively reabsorbing useful molecules (like glucose) lets the kidney clear unfamiliar toxins automatically without needing a dedicated pump for every waste chemical.",
      thinkDeeper: "Alcohol inhibits ADH release from the pituitary gland. Why does drinking alcohol cause a person to produce a large volume of pale urine and wake up dehydrated?",
      strategies: ["Never mix up Ureter (kidney → bladder) with Urethra (bladder → outside)", "For ADH questions, always write the 4-step chain: Pituitary secretes more ADH → Collecting duct MORE permeable → More water reabsorbed into blood by osmosis → Smaller volume of more concentrated urine"]
    }
  ],

  learn: {
    keyFacts: [
      "Ultrafiltration in the glomerulus/Bowman's capsule filters water, glucose, urea, and ions under high pressure; cells and proteins are too big.",
      "100% of glucose is selectively reabsorbed in the proximal convoluted tubule (PCT) by active transport.",
      "Pituitary ADH increases collecting duct permeability so more water is reabsorbed by osmosis, giving a small volume of concentrated urine.",
      "Eye accommodation: Near = ciliary contract, suspensory slack, lens thick/curved; Distant = ciliary relax, suspensory taut, lens thin.",
      "The CNS consists of the brain and spinal cord.",
      "The order of a reflex arc is: stimulus → receptor → sensory neurone → relay neurone → motor neurone → effector → response.",
      "Synapses transmit impulses chemically using neurotransmitters that diffuse across the synaptic cleft.",
      "In bright light, circular iris muscles contract, constricting the pupil; in dim light, radial muscles contract, dilating the pupil.",
      "Accommodation for a near object: ciliary muscles contract, suspensory ligaments slacken, lens becomes fat (more curved).",
      "Insulin lowers blood glucose; glucagon raises blood glucose — both secreted by the pancreas.",
      "Adrenaline is secreted by the adrenal glands and prepares the body for 'fight or flight' (raises heart rate, blood glucose and breathing rate).",
      "In Type 1 diabetes the pancreas cannot make insulin, so blood glucose rises dangerously high; it is treated by injecting insulin and monitoring diet.",
      "Negative feedback: the response opposes the initial change and restores the set point.",
      "Vasodilation increases heat loss; vasoconstriction reduces heat loss.",
      "Sweating cools the body by the evaporation of water from the skin surface.",
      "Auxin promotes cell elongation in shoots; accumulates on the shaded side, causing bending towards light.",
      "Positive phototropism: shoots grow towards light. Positive gravitropism: roots grow downwards.",
      "Synthetic auxins are used commercially as rooting powders (to grow roots on cuttings) and as selective weedkillers (killing broad-leaved weeds but not grasses).",
      "A sense organ is a group of receptor cells: eyes (light), ears (sound), nose and tongue (chemicals), skin (touch, pressure, temperature, pain).",
    ],
    flashcards: [
      { front: "What does ADH stand for, which gland secretes it, and what is its target structure?", back: "Antidiuretic hormone; secreted by the pituitary gland; increases water permeability of the kidney's collecting duct." },
      { front: "Why is there glucose in glomerular filtrate but NONE in healthy urine?", back: "Small glucose molecules enter Bowman's capsule in ultrafiltration, then 100% is selectively reabsorbed by active transport in the proximal convoluted tubule." },
      { front: "What are the two main divisions of the human nervous system?", back: "Central nervous system (brain + spinal cord) and peripheral nervous system." },
      { front: "What is the function of a relay neurone?", back: "To connect sensory and motor neurones inside the CNS; it processes and relays impulses." },
      { front: "What happens at a synapse?", back: "Neurotransmitter is released from the pre-synaptic knob, diffuses across the cleft, and triggers an impulse in the post-synaptic neurone." },
      { front: "State the order of the reflex arc.", back: "Stimulus → receptor → sensory neurone → relay neurone → motor neurone → effector → response." },
      { front: "How does the pupil respond to bright light and why?", back: "Circular muscles of the iris contract → pupil constricts. This reduces light entering the eye, protecting the retina." },
      { front: "What happens to the lens when focusing on a near object?", back: "Ciliary muscles contract, suspensory ligaments slacken, and the lens becomes fat (more curved) to increase refraction." },
      { front: "What does insulin do and what triggers its release?", back: "Insulin lowers blood glucose by stimulating glycogen storage in liver/muscle. Released when blood glucose rises." },
      { front: "What is adrenaline and what are its main effects?", back: "A hormone from the adrenal glands released in stress ('fight or flight'). It raises heart rate, raises blood glucose, increases breathing rate and diverts blood to the muscles." },
      { front: "What goes wrong in Type 1 diabetes and how is it treated?", back: "The pancreas cannot produce insulin, so blood glucose rises dangerously high. It is treated by injecting insulin and controlling the diet/monitoring blood glucose." },
      { front: "Give two commercial uses of synthetic auxins.", back: "Rooting powder (promotes root growth on cuttings) and selective weedkillers (kill broad-leaved weeds while sparing narrow-leaved grasses)." },
      { front: "What is negative feedback?", back: "A control mechanism where the response opposes the change that triggered it, restoring conditions to the set point." },
      { front: "How does sweating cool the body?", back: "Water in sweat evaporates from the skin, absorbing latent heat from the body and lowering skin temperature." },
      { front: "What is auxin and what does it do in shoots?", back: "Auxin (IAA) is a plant hormone produced at the shoot tip. It promotes cell elongation; it accumulates on the shaded side, causing the shoot to bend towards light." },
      { front: "Distinguish nervous from hormonal control in terms of speed and duration.", back: "Nervous: fast (milliseconds), short-lived. Hormonal: slow (seconds–hours), long-lasting." },
      { front: "What is the role of the hypothalamus in temperature regulation?", back: "It acts as the body's thermostat, detecting blood temperature changes and coordinating responses (sweating, vasodilation, shivering, vasoconstriction)." },
    ],
    keyTerms: [
      { term: "Ultrafiltration", definition: "High-pressure filtration of small molecules (water, glucose, urea, ions) from the glomerulus into Bowman's capsule while blood cells and proteins remain in blood." },
      { term: "Selective reabsorption", definition: "Active transport of 100% of glucose (and needed ions/amino acids) from the proximal convoluted tubule back into blood capillaries." },
      { term: "Osmoregulation", definition: "Homeostatic control of body water and ion balance by the kidneys via negative feedback involving pituitary ADH." },
      { term: "CNS", definition: "Central nervous system; consists of the brain and spinal cord; the site of coordination." },
      { term: "Stimulus", definition: "A change in the internal or external environment that is detected by a receptor." },
      { term: "Receptor", definition: "A cell (or group of cells) that detects a stimulus and converts it into an electrical impulse." },
      { term: "Effector", definition: "A muscle (which contracts) or gland (which secretes) that carries out a response." },
      { term: "Sense organ", definition: "A group of receptor cells that responds to a specific stimulus, e.g. the eye responds to light." },
      { term: "Sensory neurone", definition: "A nerve cell that carries impulses from receptors to the CNS." },
      { term: "Motor neurone", definition: "A nerve cell that carries impulses from the CNS to effectors (muscles/glands)." },
      { term: "Synapse", definition: "A junction between two neurones across which neurotransmitter molecules diffuse to transmit the impulse." },
      { term: "Reflex", definition: "A rapid, automatic, involuntary response to a stimulus that bypasses conscious thought." },
      { term: "Accommodation", definition: "The process by which the eye changes the shape of the lens to focus on objects at different distances." },
      { term: "Insulin", definition: "A hormone secreted by the pancreas that lowers blood glucose by stimulating uptake and glycogen storage." },
      { term: "Glucagon", definition: "A hormone secreted by the pancreas that raises blood glucose by stimulating glycogen breakdown in the liver." },
      { term: "Negative feedback", definition: "A control mechanism in which a deviation from the set point triggers a corrective response that opposes the change." },
      { term: "Homeostasis", definition: "The maintenance of a constant internal environment within the body despite external changes." },
      { term: "Vasodilation", definition: "Widening of blood vessels near the skin surface to increase heat loss to the environment." },
      { term: "Vasoconstriction", definition: "Narrowing of blood vessels near the skin surface to reduce heat loss to the environment." },
      { term: "Adrenaline", definition: "A hormone secreted by the adrenal glands in response to stress that prepares the body for 'fight or flight' (raises heart rate, blood glucose, breathing rate)." },
      { term: "Diabetes", definition: "A condition in which blood glucose cannot be properly controlled: Type 1 (pancreas cannot make insulin) or Type 2 (cells become resistant to insulin)." },
      { term: "Auxin", definition: "A plant hormone (IAA) produced at shoot tips that promotes cell elongation; its unequal distribution causes tropistic bending." },
      { term: "Tropism", definition: "A directional growth response of a plant to a stimulus, where the direction of growth depends on the direction of the stimulus." },
      { term: "Phototropism", definition: "The growth of a plant in response to light; shoots are positively phototropic (grow towards light)." },
      { term: "Gravitropism", definition: "The growth of a plant in response to gravity; roots are positively gravitropic (grow downwards)." },
    ],
  },

  quiz: {
    mcq: [
      {
        id: "bio-coordination-mcq-q01",
        question: "Which part of the nervous system coordinates responses during a spinal reflex?",
        options: ["Cerebral cortex", "Cerebellum", "Spinal cord", "Medulla oblongata"],
        answerIndex: 2,
        explanation: "In a spinal reflex, the relay neurone is located in the spinal cord. The reflex arc is completed without involving higher brain centres, which is why it is faster than a voluntary response.",
        difficulty: "warmup",
        guideRef: "Reflex Arcs",
      },
      {
        id: "bio-coordination-mcq-q02",
        question: "A student steps on a drawing pin. Which sequence correctly describes the reflex arc?",
        options: [
          "Motor neurone → relay neurone → sensory neurone → effector",
          "Receptor → sensory neurone → relay neurone → motor neurone → effector",
          "Receptor → motor neurone → brain → sensory neurone → effector",
          "Sensory neurone → receptor → relay neurone → motor neurone",
        ],
        answerIndex: 1,
        explanation: "The reflex arc order is: receptor (detects stimulus) → sensory neurone (to CNS) → relay neurone (in spinal cord) → motor neurone (to effector) → effector (muscle produces response). ‘Motor neurone → relay neurone → sensory neurone → effector’ and ‘Sensory neurone → receptor → relay neurone → motor neurone’ reverse the order; ‘Receptor → motor neurone → brain → sensory neurone → effector’ incorrectly routes the arc through the brain.",
        difficulty: "core",
        hints: [
          "Think about what detects the stimulus first.",
          "Remember: sensory carries signals towards the CNS, motor carries signals away from the CNS.",
          "The relay neurone is always in the middle, inside the CNS.",
        ],
        guideRef: "Reflex Arcs",
      },
      {
        id: "bio-coordination-mcq-q03",
        question: "In dim light, which change occurs in the iris to allow more light into the eye?",
        options: [
          "Circular muscles contract, pupil constricts",
          "Radial muscles contract, pupil dilates",
          "Circular muscles contract, pupil dilates",
          "Radial muscles relax, pupil constricts",
        ],
        answerIndex: 1,
        explanation: "In dim light, radial (dilator) muscles of the iris contract, pulling the iris outward and widening the pupil — this is pupil dilation. Circular muscles relax. This allows more light to reach the retina.",
        difficulty: "core",
        hints: [
          "Radial muscles run like spokes on a wheel — contracting them pulls the iris outward.",
          "Dilation means enlarging; constriction means narrowing.",
        ],
        guideRef: "The Eye and Pupil Reflex",
      },
      {
        id: "bio-coordination-mcq-q04",
        question: "Which statement about accommodation for a near object is correct?",
        options: [
          "Ciliary muscles relax; suspensory ligaments tighten; lens becomes flat",
          "Ciliary muscles contract; suspensory ligaments slacken; lens becomes fat",
          "Ciliary muscles contract; suspensory ligaments tighten; lens becomes flat",
          "Ciliary muscles relax; suspensory ligaments slacken; lens becomes fat",
        ],
        answerIndex: 1,
        explanation: "For a near object, greater refraction is needed. Ciliary muscles contract, reducing the tension on the suspensory ligaments, which slacken. The elastic lens is then free to bulge into its natural fat (more convex) shape. ‘Ciliary muscles relax; suspensory ligaments tighten; lens becomes flat’ is a correct chain, but for a DISTANT object. The other two wrong answers mismatch muscle and ligament: contracting the ciliary muscles always slackens the ligaments, and relaxing them always tightens the ligaments.",
        difficulty: "core",
        hints: [
          "A fatter lens refracts light more strongly — needed for near objects.",
          "When ciliary muscles contract, the ring they form gets smaller — this releases tension on the ligaments.",
        ],
        guideRef: "The Eye and Pupil Reflex",
      },
      {
        id: "bio-coordination-mcq-q05",
        question: "Blood glucose falls below the normal level. Which response is expected?",
        options: [
          "Pancreas releases insulin; liver stores more glycogen",
          "Pancreas releases glucagon; liver converts glycogen to glucose",
          "Adrenal gland releases insulin; muscles release glucose",
          "Pancreas releases glucagon; liver converts glucose to glycogen",
        ],
        answerIndex: 1,
        explanation: "When blood glucose is too low, the pancreas releases glucagon. Glucagon stimulates the liver to break down glycogen into glucose (glycogenolysis) and release it into the blood, raising glucose back to normal. Insulin has the opposite effect and is released when glucose is high.",
        difficulty: "warmup",
        guideRef: "Hormonal Control and Blood Glucose Regulation",
      },
      {
        id: "bio-coordination-mcq-q06",
        question: "A seedling is placed on its side in the dark. After 48 hours, the root has grown downward and the shoot has grown upward. Which combination of tropism descriptions is correct?",
        options: [
          "Root: positively gravitropic; shoot: positively gravitropic",
          "Root: negatively gravitropic; shoot: positively gravitropic",
          "Root: positively gravitropic; shoot: negatively gravitropic",
          "Root: negatively gravitropic; shoot: negatively gravitropic",
        ],
        answerIndex: 2,
        explanation: "Roots grow towards gravity (positively gravitropic — downward). Shoots grow against gravity (negatively gravitropic — upward). Since the experiment is in the dark, phototropism is eliminated, so only gravitropism drives the bending.",
        difficulty: "core",
        hints: [
          "Positive tropism = growth towards the stimulus direction.",
          "Gravity acts downward; roots grow with it, shoots grow against it.",
        ],
        guideRef: "Nervous vs Hormonal Control and Plant Tropisms",
      },
      {
        id: "bio-coordination-mcq-ed01",
        question: "In a healthy human nephron, where is 100% of the filtered glucose selectively reabsorbed back into the blood, and by what mechanism?",
        options: [
          "Bowman's capsule — by ultrafiltration",
          "Proximal convoluted tubule — by active transport",
          "Loop of Henle — by osmosis",
          "Collecting duct — controlled by ADH"
        ],
        answerIndex: 1,
        explanation: "All glucose in the glomerular filtrate is selectively reabsorbed at the proximal convoluted tubule (PCT) by active transport (using ATP from numerous mitochondria) so zero glucose remains in urine.",
        guideRef: "Excretion, the Kidney Nephron & ADH Osmoregulation (2.70–2.71 & Triple 2.72B–2.79B)",
        difficulty: "core"
      },
      {
        id: "bio-coordination-mcq-ed02",
        question: "On a hot afternoon in Singapore, a runner sweats heavily without drinking water. How does her body's osmoregulation respond?",
        options: [
          "Pituitary releases less ADH → collecting duct less permeable → large volume of dilute urine",
          "Pancreas releases more ADH → proximal tubule reabsorbs more urea → concentrated urine",
          "Pituitary releases more ADH → collecting duct more permeable → more water reabsorbed into blood → small volume of concentrated urine",
          "Kidney releases adrenaline → glomerulus stops ultrafiltration completely"
        ],
        answerIndex: 2,
        explanation: "Hypothalamic osmoreceptors detect lower blood water potential; the pituitary secretes more ADH, making the collecting duct walls more permeable so more water re-enters the blood by osmosis, producing a small volume of concentrated urine.",
        guideRef: "Excretion, the Kidney Nephron & ADH Osmoregulation (2.70–2.71 & Triple 2.72B–2.79B)",
        difficulty: "core"
      }
  ],
    qa: [
      {
        id: "bio-coordination-qa-q01",
        question: "Describe how a synapse transmits an impulse from one neurone to the next. [4 marks]",
        marks: 4,
        modelAnswer:
          "When an electrical impulse reaches the pre-synaptic knob, vesicles containing neurotransmitter molecules fuse with the pre-synaptic membrane and release neurotransmitter into the synaptic cleft. The neurotransmitter diffuses across the narrow gap and binds to receptor proteins on the post-synaptic membrane. This triggers a new electrical impulse in the post-synaptic neurone. The neurotransmitter is then broken down or reabsorbed, resetting the synapse.",
        markScheme: [
          "Impulse causes neurotransmitter to be released from pre-synaptic knob / vesicles",
          "Neurotransmitter diffuses across the synaptic cleft / gap",
          "Neurotransmitter binds to receptors on the post-synaptic membrane",
          "New impulse generated in the post-synaptic neurone",
        ],
        commonError: "Students often say the electrical impulse 'jumps' across the synapse — it cannot; only the chemical neurotransmitter crosses the gap.",
        guideRef: "Reflex Arcs",
        difficulty: "core",
        hints: [
          "Start at the arriving impulse — what does it trigger?",
          "Name the molecules released and where they go.",
          "What do they bind to and what does that cause?",
          "Mention that transmission is one-way and why.",
        ],
        strategy: "Use 'pre-synaptic' and 'post-synaptic' as structural anchors to organise your answer.",
      },
      {
        id: "bio-coordination-qa-q02",
        question: "Explain how the body responds to a rise in blood glucose concentration after a meal, using the concept of negative feedback. [5 marks]",
        marks: 5,
        modelAnswer:
          "After a meal, blood glucose concentration rises above the normal set point. The pancreas detects this rise and secretes insulin into the blood. Insulin travels to the liver and muscle cells (target organs), causing them to absorb glucose and convert it to glycogen for storage (glycogenesis). As blood glucose falls back toward the normal level, the stimulus for insulin secretion decreases. The pancreas reduces insulin secretion. This is negative feedback because the response (lowering blood glucose) opposes the original change (the rise) and restores the set point.",
        markScheme: ["Pancreas detects the rise and secretes insulin","Insulin travels in the blood to the liver / muscles (target organs)","Cells take up more glucose from the blood","Liver / muscle cells convert glucose to glycogen","Blood glucose falls back to normal / the set point, so less insulin is secreted","Negative feedback: response opposes the original change / restores set point"],
        commonError: "Confusing insulin (lowers glucose) with glucagon (raises glucose). Also, stating that 'the body destroys glucose' rather than converting it to glycogen for storage.",
        guideRef: "Hormonal Control and Blood Glucose Regulation",
        difficulty: "core",
        hints: [
          "Which organ detects and responds to blood glucose?",
          "Name the hormone released and where it acts.",
          "What happens to the glucose at the target cells?",
          "Explain why this is called 'negative' feedback — does the response add to or oppose the change?",
        ],
        strategy: "Negative feedback loop: state the change → the detection → the corrective response → the return to normal → reduced stimulus.",
      },
      {
        id: "bio-coordination-qa-q03",
        question: "A student investigates phototropism by placing seedlings in boxes with a single hole on one side. After 5 days, all shoots bend towards the hole. Design a controlled experiment to show that the bending is caused by auxin redistribution, not by light simply slowing down growth on the lit side. [6 marks]",
        marks: 6,
        modelAnswer:
          "Hypothesis: Auxin accumulates on the shaded side of the shoot tip, causing greater cell elongation there. Set up three groups, each with several seedlings:\n\nGroup 1 (experimental): Intact shoot tip, lit from one side. Expected result: shoot bends towards the light, as auxin migrates to the shaded side.\n\nGroup 2 (control): Remove the shoot tip (decapitated); lit from one side. Expected result: no bending occurs, confirming the tip produces the signal.\n\nGroup 3 (auxin redistribution test): Push a thin piece of impermeable material (mica) down through the centre of the shoot tip so that it separates the lit half from the shaded half; lit from one side. Expected result: no bending — auxin cannot move across to the shaded side. (If light simply slowed growth on the lit side, this shoot would still bend.)\n\nMeasure rate of elongation on the lit and shaded sides using a ruler and growth marks every 24 h. All other variables (light intensity, temperature, water, species of seedling) kept constant. If auxin redistribution is the mechanism, the shaded side should show measurably greater elongation. Compare results across groups.",
        markScheme: ["Clear hypothesis / prediction stated","Control: removal of shoot tip prevents bending / tip produces the tropism signal","Experimental: intact seedling bends towards light","Measurement of elongation on lit vs shaded sides, or of the angle of bend, after a stated time","Same conditions for every group (temperature, light intensity, species) / several seedlings in each group","Impermeable barrier (mica) between the lit and shaded halves of the tip gives no bending, or another test of auxin movement"],
        commonError: "Students design experiments that test whether shoots respond to light but not whether auxin redistribution is the mechanism. The experiment must specifically isolate auxin movement.",
        guideRef: "Nervous vs Hormonal Control and Plant Tropisms",
        difficulty: "challenge",
        hints: [
          "You need to isolate auxin as the cause — what would happen with no tip at all?",
          "If auxin migrates sideways, what would stop it? Think of a physical barrier.",
          "What would you measure on the lit side and on the shaded side, and after how long?",
          "Name at least three variables to control and explain why each matters.",
        ],
        strategy: "Experimental design: hypothesis → independent variable → control variable → dependent variable → results prediction for each group.",
        solutions: [
          {
            label: "Method 1: Decapitation control",
            steps: [
              "Remove shoot tips from Group 2 seedlings.",
              "Light both groups from one side equally.",
              "Observe: Group 1 bends, Group 2 does not — shows the tip is needed.",
              "This rules out the shoot bending due to light directly affecting all cells.",
            ],
          },
          {
            label: "Method 2: Agar block auxin transfer",
            steps: [
              "Remove the tip, collect auxin by placing agar block under cut tip.",
              "Place agar block off-centre on the cut stump of a decapitated seedling in the dark.",
              "Observe bending towards the side without agar — auxin from the agar promotes elongation on the side under the block.",
              "This directly demonstrates auxin causes bending without any light being involved.",
            ],
          },
        ],
      },
      {
        id: "bio-coordination-qa-ed01",
        question: "A table shows concentrations (g/dm³) in three fluids: Plasma (Protein 70, Glucose 1.0, Urea 0.3), Glomerular filtrate (Protein 0, Glucose 1.0, Urea 0.3), and Urine (Protein 0, Glucose 0, Urea 20.0). Explain the differences for protein, glucose, and urea. [5]",
        marks: 5,
        modelAnswer: "Protein is 70 g/dm³ in plasma but 0 in filtrate and urine because protein molecules are too large to pass through the capillary/basement membrane pores during high-pressure ultrafiltration at the glomerulus/Bowman's capsule (1). Glucose passes into the filtrate (1.0 g/dm³) as a small molecule, but falls to 0 in urine because 100% of glucose is selectively reabsorbed into the blood at the proximal convoluted tubule (1) by active transport (1). Urea is filtered freely into Bowman's capsule (0.3 g/dm³) and rises to 20.0 g/dm³ in urine because most of the water is reabsorbed along the nephron/collecting duct (under ADH control) while urea is left behind (2).",
        markScheme: [
          "proteins too large to pass through glomerulus / Bowman's capsule during ultrafiltration",
          "all / 100% of glucose selectively reabsorbed at proximal convoluted tubule (PCT)",
          "by active transport (using ATP / against concentration gradient)",
          "most water reabsorbed (in loop of Henle / collecting duct by osmosis)",
          "concentrating the remaining urea in a much smaller volume of urine"
        ],
        commonError: "Saying urea is 'actively pumped into the collecting duct to reach 20 g/dm³' — urea concentration rises simply because water is reabsorbed out of the tubule!",
        guideRef: "Excretion, the Kidney Nephron & ADH Osmoregulation (2.70–2.71 & Triple 2.72B–2.79B)",
        difficulty: "challenge",
        hints: ["Why can't plasma proteins enter Bowman's capsule?", "Where does all the glucose go after Bowman's capsule?", "Why does urea's concentration jump about 67-fold even though no extra urea is added?"]
      }
  ],
  },

  questionBank: {
    mcqPapers: [
      // ── MCQ PAPER 1 ── neurone types, synapse, reflex arc, eye structure
      {
        id: "bio-coordination-bankmcq-1",
        title: "Question Bank — MCQ Paper 1",
        description: "Neurone types, synapse, reflex arc, and eye structure.",
        questions: [
          {
            id: "bio-coordination-bm1-01",
            question: "Which type of neurone carries impulses FROM the CNS TO a muscle?",
            options: [
              "Sensory neurone",
              "Relay neurone",
              "Motor neurone",
              "Receptor cell",
            ],
            answerIndex: 2,
            explanation:
              "Motor neurones carry impulses from the CNS to effectors such as muscles and glands. Sensory neurones carry impulses TO the CNS from receptors; relay neurones are entirely within the CNS.",
            difficulty: "warmup",
            guideRef: "The Human Nervous System",
          },
          {
            id: "bio-coordination-bm1-02",
            question:
              "What is the role of the myelin sheath that surrounds many axons?",
            options: [
              "It produces neurotransmitters for the synapse",
              "It insulates the axon and speeds up impulse transmission",
              "It carries nutrients from the cell body to the axon tip",
              "It converts electrical impulses into chemical signals",
            ],
            answerIndex: 1,
            explanation:
              "The myelin sheath is a fatty insulating layer. It allows saltatory conduction — the impulse jumps between nodes of Ranvier — greatly increasing transmission speed. It does not produce neurotransmitters or carry nutrients.",
            difficulty: "warmup",
            guideRef: "The Human Nervous System",
          },
          {
            id: "bio-coordination-bm1-03",
            question:
              "How does transmission across a synapse differ from transmission along a neurone?",
            options: [
              "Transmission along the neurone is chemical; across the synapse it is electrical",
              "Transmission across the synapse is chemical (neurotransmitter); along the neurone it is electrical",
              "Both are electrical but the synapse reverses the signal direction",
              "Both are chemical but different neurotransmitters are used in each section",
            ],
            answerIndex: 1,
            explanation:
              "Impulses travel as electrical changes in membrane potential along the neurone. At the synapse, neurotransmitter molecules are released, diffuse across the cleft, and bind to receptors on the post-synaptic membrane to trigger a new electrical impulse.",
            difficulty: "core",
            hints: [
              "Think about what physically crosses the synaptic gap.",
              "Electrical signals travel along membranes; chemical signals travel through fluid.",
              "The gap prevents direct electrical continuity between neurones.",
            ],
            guideRef: "Reflex Arcs",
          },
          {
            id: "bio-coordination-bm1-04",
            question:
              "In a withdrawal reflex, what is the correct order of structures involved?",
            options: [
              "Receptor → motor neurone → relay neurone → sensory neurone → effector",
              "Receptor → sensory neurone → relay neurone → motor neurone → effector",
              "Receptor → relay neurone → sensory neurone → motor neurone → effector",
              "Effector → sensory neurone → relay neurone → motor neurone → receptor",
            ],
            answerIndex: 1,
            explanation:
              "The reflex arc always runs: receptor → sensory neurone → relay neurone (in spinal cord) → motor neurone → effector. This unidirectional pathway is fixed because neurotransmitter release and receptor sites are polarised.",
            difficulty: "warmup",
            guideRef: "Reflex Arcs",
          },
          {
            id: "bio-coordination-bm1-05",
            question:
              "Why can nerve impulses only travel in ONE direction across a synapse?",
            options: [
              "The fluid-filled synaptic cleft is too narrow for electrical ions to diffuse backwards across the gap",
              "Neurotransmitter is released only from the pre-synaptic membrane and receptors are only on the post-synaptic membrane",
              "The fatty myelin sheath covers the entire synaptic cleft and blocks any impulse travelling in reverse",
              "The relay neurone contains one-way mechanical valves that close whenever an impulse tries to reverse",
            ],
            answerIndex: 1,
            explanation:
              "Neurotransmitter is only produced and released from vesicles in the pre-synaptic knob, and receptor proteins that respond to it are only present on the post-synaptic membrane. This structural asymmetry enforces one-way transmission.",
            difficulty: "core",
            hints: [
              "Think about which side releases chemicals and which side receives them.",
              "Receptors are specific protein structures — where are they located?",
              "Myelin is on the axon, not involved in the synaptic gap.",
            ],
            strategy:
              "When asked 'why only one way', always link to structural asymmetry (release site vs receptor site), not just 'the gap is too small'.",
            guideRef: "Reflex Arcs",
          },
          {
            id: "bio-coordination-bm1-06",
            question:
              "Which structure in the eye is responsible for the MAJORITY of light refraction?",
            options: ["Lens", "Iris", "Cornea", "Retina"],
            answerIndex: 2,
            explanation:
              "The cornea performs about 70% of the eye's total refraction because light undergoes the greatest change in speed at the air-to-cornea boundary. The lens fine-tunes focus (accommodation) but contributes only about 30% of total refraction.",
            difficulty: "core",
            hints: [
              "Refraction occurs at boundaries between media of different densities.",
              "The biggest density change is at the very front of the eye.",
              "The lens changes shape — it adjusts focus, but does most refraction happen there?",
            ],
            guideRef: "The Eye and Pupil Reflex",
          },
          {
            id: "bio-coordination-bm1-07",
            question:
              "Which layer of the eye contains the photoreceptor cells (rods and cones)?",
            options: ["Cornea", "Iris", "Choroid", "Retina"],
            answerIndex: 3,
            explanation:
              "The retina is the innermost layer at the back of the eye, containing rod cells (sensitive to low light, monochromatic) and cone cells (colour vision, bright light). The choroid is pigmented to absorb stray light; the iris controls pupil size.",
            difficulty: "warmup",
            guideRef: "The Eye and Pupil Reflex",
          },
          {
            id: "bio-coordination-bm1-08",
            question:
              "A person moves from a brightly lit room into a dark room. Which muscle action adjusts the pupil?",
            options: [
              "Radial muscles contract, circular muscles relax — pupil dilates",
              "Circular muscles contract, radial muscles relax — pupil constricts",
              "Both circular and radial muscles contract — pupil constricts",
              "Both circular and radial muscles relax — pupil dilates",
            ],
            answerIndex: 0,
            explanation:
              "In dim light, radial (dilator) muscles of the iris contract and circular (constrictor) muscles relax, widening the pupil to allow more light in. In bright light, the opposite occurs.",
            difficulty: "core",
            hints: [
              "Radial muscles are arranged like spokes — what happens when spokes shorten?",
              "Circular muscles are arranged as a ring — shortening them squeezes the pupil.",
              "Dark room = need MORE light, so pupil should get BIGGER.",
            ],
            guideRef: "The Eye and Pupil Reflex",
          },
          {
            id: "bio-coordination-bm1-09",
            question:
              "During accommodation to view a NEAR object, what change occurs in the lens?",
            options: [
              "Ciliary muscles relax, suspensory ligaments tighten, lens becomes flatter",
              "Ciliary muscles contract, suspensory ligaments slacken, lens becomes more rounded",
              "Ciliary muscles contract, suspensory ligaments tighten, lens becomes flatter",
              "Ciliary muscles relax, suspensory ligaments slacken, lens becomes more rounded",
            ],
            answerIndex: 1,
            explanation:
              "For near vision: ciliary muscles contract → ring gets smaller → suspensory ligaments slacken → elastic lens recoils to a fatter, more curved shape → greater refractive power needed to converge light from a close source.",
            difficulty: "challenge",
            hints: [
              "Ciliary muscles form a ring. Contraction means the ring SHRINKS.",
              "Suspensory ligaments are attached between the ciliary body and lens — if the ring shrinks, the ligaments go slack.",
              "Slack ligaments means less tension on the lens — what shape does an elastic object adopt when tension is released?",
              "Near objects require MORE bending of light, so a FATTER lens is needed.",
            ],
            strategy:
              "Work through the mechanical chain: ciliary muscle → ligament tension → lens shape → refractive power. Don't try to memorise the answer; derive it each time.",
            guideRef: "The Eye and Pupil Reflex",
          },
          {
            id: "bio-coordination-bm1-10",
            question:
              "Which of the following best explains why a reflex response is faster than a voluntary response?",
            options: [
              "Reflexes use thicker, myelinated neurones that conduct faster",
              "Reflexes bypass the cerebral cortex, reducing the number of synapses in the pathway",
              "Reflex impulses travel at twice the speed along the axon",
              "Reflex arcs contain no synapses, so nothing slows the impulse down",
            ],
            answerIndex: 1,
            explanation:
              "The key factors are the number of synapses and the time the brain needs to decide. Each synapse introduces a delay (~0.5 ms) because of neurotransmitter release and diffusion. By routing through just the spinal cord rather than the brain, the reflex arc has fewer synapses (but not none), a shorter path and no cortical processing time.",
            difficulty: "challenge",
            hints: [
              "Myelination does speed conduction, but both reflexes and voluntary actions can use myelinated neurones.",
              "Each synapse adds a delay — count how many synapses each route has.",
              "A reflex arc does have synapses, in the spinal cord. Does a pathway through the brain have fewer of them or more?",
              "What role does the cerebral cortex play in voluntary movement?",
            ],
            strategy:
              "For 'why is X faster' questions, always consider synaptic delays alongside conduction speed and pathway length.",
            guideRef: "Reflex Arcs",
          },
        ],
      },

      // ── MCQ PAPER 2 ── pupil reflex, accommodation, adrenaline, blood glucose
      {
        id: "bio-coordination-bankmcq-2",
        title: "Question Bank — MCQ Paper 2",
        description:
          "Pupil reflex, accommodation, adrenaline, blood glucose regulation.",
        questions: [
          {
            id: "bio-coordination-bm2-01",
            question: "Which hormone is secreted by the adrenal glands in response to stress or danger?",
            options: ["Insulin", "Glucagon", "Adrenaline", "Oestrogen"],
            answerIndex: 2,
            explanation:
              "Adrenaline is secreted by the adrenal glands (located above the kidneys) in response to stress, fear, or excitement. It prepares the body for 'fight or flight' by raising heart rate, dilating airways, and increasing blood glucose.",
            difficulty: "warmup",
            guideRef: "Hormonal Control and Blood Glucose Regulation",
          },
          {
            id: "bio-coordination-bm2-02",
            question:
              "After a carbohydrate-rich meal, blood glucose rises. Which hormone is released and what does it do?",
            options: [
              "Glucagon from the pancreas; converts glycogen to glucose in the liver",
              "Insulin from the pancreas; stimulates cells to absorb glucose and converts glucose to glycogen",
              "Adrenaline from the adrenal glands; inhibits glucose uptake by cells",
              "Insulin from the liver; breaks down glycogen into glucose",
            ],
            answerIndex: 1,
            explanation:
              "Rising blood glucose triggers beta cells in the islets of Langerhans (pancreas) to secrete insulin. Insulin promotes uptake of glucose by body cells and stimulates the liver to convert glucose into glycogen (glycogenesis), lowering blood glucose back to normal.",
            difficulty: "warmup",
            guideRef: "Hormonal Control and Blood Glucose Regulation",
          },
          {
            id: "bio-coordination-bm2-03",
            question:
              "A person has not eaten for several hours and their blood glucose falls below normal. Which response occurs?",
            options: [
              "Beta cells secrete more insulin to conserve glucose",
              "Alpha cells secrete glucagon; liver converts glycogen to glucose",
              "Adrenal glands release insulin to raise blood glucose",
              "Alpha cells secrete insulin; muscles absorb less glucose",
            ],
            answerIndex: 1,
            explanation:
              "Low blood glucose stimulates alpha cells in the islets of Langerhans to secrete glucagon. Glucagon stimulates the liver to convert glycogen into glucose (glycogenolysis), releasing it into the blood and restoring normal levels.",
            difficulty: "core",
            hints: [
              "Two cell types in the pancreas: alpha cells and beta cells — which secretes which hormone?",
              "Glucagon and glucose share the same root — glucagon RAISES glucose.",
              "Think liver as the glucose store — where does the new glucose come from?",
            ],
            guideRef: "Hormonal Control and Blood Glucose Regulation",
          },
          {
            id: "bio-coordination-bm2-04",
            question:
              "In Type 1 diabetes, the pancreas cannot produce insulin. Why is this life-threatening if untreated?",
            options: [
              "Blood glucose falls permanently because no glucagon is made",
              "Blood glucose rises to dangerously high levels because cells cannot absorb glucose",
              "Body cells absorb too much glucose, causing hypoglycaemia",
              "The liver produces excess glycogen, causing liver failure",
            ],
            answerIndex: 1,
            explanation:
              "Without insulin, cells cannot take up glucose from the blood (especially muscle and fat cells). Blood glucose remains very high (hyperglycaemia). The kidneys cannot reabsorb all of it, so glucose appears in urine (glycosuria). Cells, starved of glucose, break down fats and proteins instead, which can lead to diabetic ketoacidosis.",
            difficulty: "core",
            hints: [
              "Insulin's job is to LOWER blood glucose — what happens without it?",
              "High blood glucose means glucose stays in blood, not in cells.",
              "Think about what cells use for energy when glucose cannot enter them.",
            ],
            guideRef: "Hormonal Control and Blood Glucose Regulation",
          },
          {
            id: "bio-coordination-bm2-05",
            question:
              "Which of the following is an effect of adrenaline on the body?",
            options: [
              "Decreased heart rate and widened blood vessels in skin",
              "Increased heart rate, raised blood glucose, and widened airways",
              "Lowered blood glucose and slower breathing",
              "Increased digestive activity and reduced muscle blood flow",
            ],
            answerIndex: 1,
            explanation:
              "Adrenaline prepares the body for 'fight or flight': it increases heart rate (more blood to muscles), converts glycogen to glucose (more fuel), dilates bronchioles (more oxygen), and redirects blood from digestive organs to muscles. Digestion is REDUCED, not increased.",
            difficulty: "warmup",
            guideRef: "Hormonal Control and Blood Glucose Regulation",
          },
          {
            id: "bio-coordination-bm2-06",
            question:
              "The pupil reflex is an example of a reflex arc. Which nerve is responsible for the constriction response when bright light is detected?",
            options: [
              "The optic nerve carries both the sensory and motor signals",
              "Sensory signal travels via the optic nerve; motor signal travels via the oculomotor nerve to the circular iris muscles",
              "Sensory signal travels via the oculomotor nerve; motor signal via the optic nerve",
              "Both signals travel through the trigeminal nerve",
            ],
            answerIndex: 1,
            explanation:
              "Light detected by retinal photoreceptors → optic nerve (sensory) → brain stem → oculomotor nerve (motor) → circular muscles of the iris contract → pupil constricts. The optic nerve is sensory only; it does not carry motor commands.",
            difficulty: "challenge",
            hints: [
              "Sensory (afferent) signals always travel TO the CNS — which nerve connects the eye to the brain?",
              "Motor (efferent) signals travel FROM the CNS — the oculomotor nerve controls eye muscles.",
              "The pupil reflex arc goes: retina → optic nerve → brain stem → oculomotor nerve → iris.",
            ],
            guideRef: "The Eye and Pupil Reflex",
          },
          {
            id: "bio-coordination-bm2-07",
            question:
              "A student shines a torch into their left eye. Both pupils constrict. Why does the RIGHT pupil also constrict?",
            options: [
              "Light from the left eye scatters through the skull and stimulates the right retina",
              "Nerve fibres from the left eye cross at the optic chiasma and the consensual reflex pathway stimulates the right iris",
              "The right eye independently detects increased ambient light",
              "Adrenaline released from the brain constricts both pupils simultaneously",
            ],
            answerIndex: 1,
            explanation:
              "Optic nerve fibres from each eye partially cross at the optic chiasma. The brain stem relay for the pupil reflex sends signals bilaterally — the consensual pupillary reflex — so constricting signals reach both oculomotor nerves, causing both pupils to constrict even when only one eye is stimulated.",
            difficulty: "challenge",
            hints: [
              "The optic chiasma is where some fibres from each eye cross to the opposite side.",
              "The brain stem sends signals to both eyes — this is called the consensual reflex.",
              "The right pupil constricting is NORMAL and expected — clinically it checks brain stem integrity.",
            ],
            strategy:
              "For IGCSE, the key point is that the reflex is bilateral due to crossing nerve pathways in the brain stem. You don't need to name the optic chiasma at IGCSE, but knowing it helps you reason.",
            guideRef: "The Eye and Pupil Reflex",
          },
          {
            id: "bio-coordination-bm2-08",
            question:
              "Which cells in the pancreas secrete glucagon?",
            options: ["Beta cells", "Alpha cells", "Delta cells", "Exocrine acinar cells"],
            answerIndex: 1,
            explanation:
              "Alpha cells in the islets of Langerhans secrete glucagon in response to low blood glucose. Beta cells secrete insulin. Delta cells secrete somatostatin (not required at IGCSE). Acinar cells are exocrine cells that secrete digestive enzymes — not hormones.",
            difficulty: "core",
            hints: [
              "Alphabetical order: Alpha comes before Beta — Alpha secretes Glucagon, Beta secretes Insulin.",
              "Islets of Langerhans are the endocrine portions of the pancreas.",
            ],
            guideRef: "Hormonal Control and Blood Glucose Regulation",
          },
          {
            id: "bio-coordination-bm2-09",
            question:
              "What is the term for the process by which the liver converts glycogen back into glucose?",
            options: ["Glycogenesis", "Glycolysis", "Glycogenolysis", "Gluconeogenesis"],
            answerIndex: 2,
            explanation:
              "Glycogenolysis is the breakdown of glycogen into glucose. Glycogenesis is the synthesis of glycogen FROM glucose (the opposite). Glycolysis is the breakdown of glucose for energy (cellular respiration). Gluconeogenesis is making glucose from non-carbohydrate precursors.",
            difficulty: "challenge",
            hints: [
              "'Lysis' means breaking down — glycogen-lysis = breaking down glycogen.",
              "'Genesis' means making — glycogen-genesis = making glycogen.",
              "The stimulus is LOW blood glucose — so you need to release glucose, not store it.",
            ],
            guideRef: "Hormonal Control and Blood Glucose Regulation",
          },
          {
            id: "bio-coordination-bm2-10",
            question:
              "In which organ are the islets of Langerhans, the source of insulin and glucagon, located?",
            options: ["Liver", "Adrenal gland", "Pancreas", "Kidney"],
            answerIndex: 2,
            explanation:
              "The islets of Langerhans are clusters of endocrine cells within the pancreas. The pancreas is a dual-function gland — its exocrine cells produce digestive enzymes and its endocrine islet cells produce insulin (beta cells) and glucagon (alpha cells).",
            difficulty: "warmup",
            guideRef: "Hormonal Control and Blood Glucose Regulation",
          },
        ],
      },

      // ── MCQ PAPER 3 ── homeostasis, temperature control, sweating, vasoconstriction
      {
        id: "bio-coordination-bankmcq-3",
        title: "Question Bank — MCQ Paper 3",
        description:
          "Homeostasis, temperature control, sweating, and vasoconstriction.",
        questions: [
          {
            id: "bio-coordination-bm3-01",
            question:
              "Which of the following is the correct definition of homeostasis?",
            options: [
              "The maintenance of a constant external environment around an organism",
              "The maintenance of a constant internal environment within the organism",
              "The regulation of blood glucose only, using insulin and glucagon",
              "The process of detecting stimuli and producing a response",
            ],
            answerIndex: 1,
            explanation:
              "Homeostasis is the maintenance of a stable internal environment despite changes in external conditions. It involves regulation of body temperature, blood glucose, water balance, and other variables. It is NOT limited to one variable.",
            difficulty: "warmup",
            guideRef: "Homeostasis: Temperature Control",
          },
          {
            id: "bio-coordination-bm3-02",
            question:
              "What is the normal core body temperature in humans, and where is the thermoregulatory centre located?",
            options: [
              "36°C; cerebellum",
              "37°C; hypothalamus",
              "37°C; medulla oblongata",
              "38°C; hypothalamus",
            ],
            answerIndex: 1,
            explanation:
              "Normal human core body temperature is approximately 37°C. The hypothalamus in the brain acts as the body's thermostat — it detects changes in blood temperature and coordinates the corrective responses.",
            difficulty: "warmup",
            guideRef: "Homeostasis: Temperature Control",
          },
          {
            id: "bio-coordination-bm3-03",
            question:
              "When the body is too HOT, which TWO responses help reduce body temperature?",
            options: [
              "Vasoconstriction and increased metabolic rate",
              "Vasodilation and sweating",
              "Shivering and vasoconstriction",
              "Vasodilation and increased hair erection",
            ],
            answerIndex: 1,
            explanation:
              "Vasodilation brings more blood to the skin surface so heat can radiate away. Sweating releases water onto the skin; evaporation requires heat energy (latent heat of vaporisation), cooling the skin. Vasoconstriction and shivering are responses to cold, not heat.",
            difficulty: "warmup",
            guideRef: "Homeostasis: Temperature Control",
          },
          {
            id: "bio-coordination-bm3-04",
            question:
              "How does sweating cool the body?",
            options: [
              "Sweat absorbs heat from the air around the skin",
              "Evaporation of sweat removes latent heat from the skin surface",
              "Sweat dilutes the blood, reducing its temperature",
              "Sweat glands use metabolic reactions that cool surrounding tissue",
            ],
            answerIndex: 1,
            explanation:
              "Evaporation of water (sweat) from the skin surface is an endothermic process — it requires energy. This energy is taken from the skin and underlying blood, lowering their temperature. This is called the latent heat of vaporisation.",
            difficulty: "core",
            hints: [
              "Think about what happens when you step out of a swimming pool on a breezy day.",
              "Evaporation requires energy — where does that energy come from?",
              "The key word is 'latent heat of vaporisation'.",
            ],
            guideRef: "Homeostasis: Temperature Control",
          },
          {
            id: "bio-coordination-bm3-05",
            question:
              "What is vasodilation and how does it help cool the body?",
            options: [
              "Constriction of arterioles near the skin; less blood near surface; less heat lost",
              "Widening of arterioles near the skin; more blood near surface; more heat radiated away",
              "Widening of veins deep in the body; blood moves away from skin",
              "Constriction of capillaries; reduces blood pressure",
            ],
            answerIndex: 1,
            explanation:
              "Vasodilation is the widening of arterioles just beneath the skin. More blood flows near the skin surface; the skin flushes pink and more heat is lost by radiation and convection to the environment. This is a key cooling mechanism.",
            difficulty: "core",
            hints: [
              "'Dilation' = widening. 'Vaso' = blood vessel.",
              "Wider vessels → more blood flow → more heat at the surface.",
              "Think of a radiator — more water through it means more heat released.",
            ],
            guideRef: "Homeostasis: Temperature Control",
          },
          {
            id: "bio-coordination-bm3-06",
            question:
              "When the body is too COLD, which response generates heat through rapid muscle contractions?",
            options: [
              "Vasodilation",
              "Sweating",
              "Shivering",
              "Hair erection (goosebumps)",
            ],
            answerIndex: 2,
            explanation:
              "Shivering is rapid involuntary skeletal muscle contractions. Muscle contraction requires ATP; the inefficiency of this process releases heat as a by-product, warming the body. Goosebumps trap an insulating layer of air (effective in furry animals but not humans).",
            difficulty: "warmup",
            guideRef: "Homeostasis: Temperature Control",
          },
          {
            id: "bio-coordination-bm3-07",
            question:
              "A runner exercises vigorously. Their skin becomes red and they sweat profusely. Which mechanisms are being used simultaneously?",
            options: [
              "Vasodilation only",
              "Vasoconstriction and shivering",
              "Vasodilation and sweating",
              "Hair erection and reduced blood flow to skin",
            ],
            answerIndex: 2,
            explanation:
              "Exercise raises core temperature. The hypothalamus triggers both vasodilation (skin flushes red as blood moves to the surface) and sweating (sweat glands produce more sweat for evaporative cooling). These work together to dissipate the extra heat generated by muscles.",
            difficulty: "core",
            hints: [
              "Red skin = more blood near the surface = vasodilation.",
              "Sweating = evaporative cooling.",
              "Both responses aim to LOSE heat — the body is too hot from exercise.",
            ],
            guideRef: "Homeostasis: Temperature Control",
          },
          {
            id: "bio-coordination-bm3-08",
            question:
              "The hypothalamus acts as a thermostat. How does it detect that the body temperature has risen?",
            options: [
              "It receives nerve signals from sweat glands about sweat production rate",
              "Thermoreceptors in the skin release a hormone into the blood that travels to the hypothalamus",
              "Blood flowing through the hypothalamus is above 37°C, stimulating its thermosensitive neurons directly",
              "The hypothalamus measures the rate of metabolic reactions in the liver",
            ],
            answerIndex: 2,
            explanation:
              "The hypothalamus contains thermosensitive neurons that directly monitor blood temperature. When blood flowing through is warmer than the set point (~37°C), these neurons trigger cooling responses. Peripheral thermoreceptors in the skin provide additional (anticipatory) signals, but the core thermostat is in the hypothalamus itself.",
            difficulty: "challenge",
            hints: [
              "The hypothalamus is in the brain — blood passes through it constantly.",
              "It doesn't just receive signals from outside — it monitors temperature DIRECTLY.",
              "Peripheral skin receptors help anticipate temperature changes, but the set-point detection is in the hypothalamus.",
            ],
            strategy:
              "For IGCSE, accept that both central (hypothalamus) and peripheral (skin) receptors play a role, but emphasise the hypothalamus as the control centre.",
            guideRef: "Homeostasis: Temperature Control",
          },
          {
            id: "bio-coordination-bm3-09",
            question:
              "Which of the following correctly describes negative feedback in thermoregulation?",
            options: [
              "An increase in body temperature causes responses that further increase body temperature",
              "A deviation from the set point triggers responses that return the variable back towards the set point",
              "The body temperature is kept constant by stopping all metabolic reactions",
              "Cooling responses are triggered by a decrease in body temperature",
            ],
            answerIndex: 1,
            explanation:
              "Negative feedback means a deviation from the set point triggers a response that OPPOSES the deviation, returning the variable back to normal. If temperature rises, cooling responses are triggered; if it falls, warming responses occur. This is the basis of homeostasis.",
            difficulty: "core",
            hints: [
              "'Negative' means the response is OPPOSITE to the change.",
              "Think: too hot → cool down; too cold → warm up.",
              "Positive feedback would amplify the change — that is NOT homeostasis.",
            ],
            guideRef: "Homeostasis: Temperature Control",
          },
          {
            id: "bio-coordination-bm3-10",
            question:
              "Enzymes work best at 37°C in the human body. Why is maintaining this temperature so critical for metabolism?",
            options: [
              "Above 37°C, enzymes become permanently inactive only because all substrate molecules evaporate out of cells",
              "Significantly above 37°C enzymes denature (losing active-site shape), while below 37°C lower kinetic energy slows reactions",
              "Below 37°C, white blood cells immediately recognise body enzymes as foreign antigens and destroy them",
              "Enzyme activity in mammals is unaffected by body temperature because only blood pH controls metabolic rate",
            ],
            answerIndex: 1,
            explanation:
              "Enzymes are proteins with a specific 3-D shape, including the active site. Even a small rise above the optimum can begin to denature the enzyme (alter its tertiary structure), reducing the complementarity between active site and substrate. Below the optimum, reduced kinetic energy means fewer enzyme-substrate collisions. Either deviation slows metabolism.",
            difficulty: "challenge",
            hints: [
              "Enzymes are proteins — heat denatures proteins by breaking hydrogen bonds.",
              "Denaturation changes the shape of the active site.",
              "Low temperature = less kinetic energy = fewer collisions, not denaturation.",
              "Link to the induced-fit or lock-and-key model of enzyme action.",
            ],
            strategy:
              "Always specify the mechanism: denaturing (high T) vs. reduced collision frequency (low T). Both reduce enzyme effectiveness but by different mechanisms.",
            guideRef: "Homeostasis: Temperature Control",
          },
        ],
      },

      // ── MCQ PAPER 4 ── plant tropisms, auxin, nervous vs hormonal comparison, synoptic
      {
        id: "bio-coordination-bankmcq-4",
        title: "Question Bank — MCQ Paper 4",
        description:
          "Plant tropisms, auxin, nervous vs hormonal control, and synoptic challenge.",
        questions: [
          {
            id: "bio-coordination-bm4-01",
            question: "What is a tropism in plants?",
            options: [
              "A hormone that controls plant growth",
              "A directional growth response by a plant to a stimulus",
              "The movement of a plant towards sunlight",
              "A reflex response controlled by the plant nervous system",
            ],
            answerIndex: 1,
            explanation:
              "A tropism is a directional growth response of a plant or part of a plant to an external stimulus. The direction of growth is determined by the direction of the stimulus. Plants have no nervous system — tropisms are driven by differential hormone distribution.",
            difficulty: "warmup",
            guideRef: "Nervous vs Hormonal Control and Plant Tropisms",
          },
          {
            id: "bio-coordination-bm4-02",
            question:
              "A shoot tip is illuminated from one side. Which of the following correctly describes auxin distribution and the resulting growth response?",
            options: [
              "Auxin moves to the illuminated side; that side grows faster; shoot bends away from light",
              "Auxin moves to the shaded side; that side grows faster; shoot bends towards light",
              "Auxin is destroyed on the illuminated side; growth is equal on both sides",
              "Auxin moves to the shaded side; that side grows slower; shoot bends towards light",
            ],
            answerIndex: 1,
            explanation:
              "Auxin (IAA) is redistributed away from the light source to the shaded side of the shoot. On the shaded side, higher auxin concentration promotes greater cell elongation. The shaded side grows faster and longer, causing the tip to curve towards the light (positive phototropism).",
            difficulty: "core",
            hints: [
              "Auxin moves AWAY from light — towards the shade.",
              "Higher auxin = more cell elongation in shoots.",
              "The side that elongates more is longer — which way does a longer side push the tip?",
            ],
            guideRef: "Nervous vs Hormonal Control and Plant Tropisms",
          },
          {
            id: "bio-coordination-bm4-03",
            question:
              "What is geotropism (gravitropism), and how does auxin explain the downward growth of roots?",
            options: [
              "Roots grow towards gravity; high auxin on the lower side INHIBITS root elongation, so the upper side elongates more, bending the root downwards",
              "Roots grow towards gravity; high auxin on the lower side promotes root elongation, so the root tip bends upwards",
              "Roots grow away from gravity; low auxin on the lower side promotes elongation",
              "Roots grow towards gravity because of gravitational pull on the cells, not auxin",
            ],
            answerIndex: 0,
            explanation:
              "Auxin accumulates on the lower side of a horizontal root due to gravity. In roots (unlike shoots), high auxin INHIBITS elongation. So the lower side elongates less than the upper side, and the root bends downwards — towards gravity (positive geotropism).",
            difficulty: "challenge",
            hints: [
              "Key distinction: auxin PROMOTES elongation in SHOOTS but INHIBITS elongation in ROOTS at the same concentration.",
              "Gravity causes auxin to settle on the lower side.",
              "Lower side has more auxin → in roots, this INHIBITS growth → lower side shorter → tip bends down.",
            ],
            strategy:
              "Draw a horizontal root, mark where auxin accumulates (lower), then ask: does high auxin promote or inhibit in roots? This is the classic exam trap.",
            guideRef: "Nervous vs Hormonal Control and Plant Tropisms",
          },
          {
            id: "bio-coordination-bm4-04",
            question:
              "An investigator removes the tip of a seedling shoot and replaces it with a plain agar block (no auxin). The seedling is then illuminated from one side. What will happen?",
            options: [
              "The shoot will hardly grow and will not bend",
              "The shoot will bend towards the light because the stump still produces auxin",
              "The shoot will bend away from the light due to photosynthesis in the stump",
              "The shoot will grow faster than normal because the agar replaces the tip",
            ],
            answerIndex: 0,
            explanation:
              "The tip is the source of auxin. With the tip gone and only plain agar in its place, almost no auxin reaches the cells below, so they elongate very little. There is also no extra auxin on the shaded side, so the shoot does not bend.",
            difficulty: "core",
            hints: [
              "Where is auxin produced? The tip.",
              "If the tip is gone and agar has no auxin, what happens to the auxin gradient?",
              "No auxin from the tip = very little elongation on either side = no bending.",
            ],
            guideRef: "Nervous vs Hormonal Control and Plant Tropisms",
          },
          {
            id: "bio-coordination-bm4-05",
            question:
              "Weed killers (herbicides) such as 2,4-D are synthetic auxins. At high concentrations they selectively kill broad-leaved weeds but not narrow-leaved grass. Which of the following best explains this selectivity?",
            options: [
              "Narrow-leaved grass completely lacks auxin hormones and receptor proteins, so synthetic auxins have no effect on its cells",
              "Broad-leaved weeds are more sensitive to high auxin, causing uncontrolled growth and death, whereas grass tolerates it",
              "Grass leaves secrete specific digestive enzymes onto their cuticle that break down the herbicide before it can enter cells",
              "Narrow-leaved grass has lignified waterproof cell walls across every leaf surface that block any synthetic auxin uptake",
            ],
            answerIndex: 1,
            explanation:
              "At very high auxin concentrations, broad-leaved dicot plants over-stimulate cell growth — stems grow abnormally fast, vascular tissue is disrupted, and the plant ultimately dies. Monocot grasses are physiologically less responsive to the same concentrations, so they are less affected. This is a practical application of differential auxin sensitivity.",
            difficulty: "challenge",
            hints: [
              "2,4-D mimics auxin — so think about what TOO MUCH auxin does to a plant.",
              "Different plant types (monocots vs dicots) respond differently to auxin.",
              "Over-stimulation of growth can be just as damaging as under-stimulation.",
            ],
            strategy:
              "For herbicide questions: identify that synthetic auxins work by over-stimulating — not by blocking. Then explain the differential sensitivity between plant types.",
            guideRef: "Nervous vs Hormonal Control and Plant Tropisms",
          },
          {
            id: "bio-coordination-bm4-06",
            question:
              "Which of the following is a key difference between nervous and hormonal control?",
            options: [
              "Nervous control is slower and longer-lasting; hormonal control is faster and short-lived",
              "Nervous control is faster and more localised; hormonal control is slower, travels in blood, and has widespread or long-lasting effects",
              "Both nervous and hormonal systems use electrical signals along the same pathways",
              "Hormonal signals are always faster because hormones travel at the speed of blood flow",
            ],
            answerIndex: 1,
            explanation:
              "Nervous control: fast (milliseconds), short-lived, precise/localised (targets specific cells or organs via neurones). Hormonal control: slower (seconds to hours), longer-lasting, transported in blood to widespread target tissues. Knowing these contrasts is fundamental to IGCSE Biology.",
            difficulty: "core",
            hints: [
              "Nerve impulses travel at up to 120 m/s — blood flows at about 0.5 m/s.",
              "Hormones persist in the blood until broken down — nerve signals stop when the impulse ends.",
              "A reflex takes ~50 ms; a hormonal response to stress may take seconds.",
            ],
            guideRef: "Nervous vs Hormonal Control and Plant Tropisms",
          },
          {
            id: "bio-coordination-bm4-07",
            question:
              "A student argues that the hormonal system is 'always better' than the nervous system because hormones can reach every cell in the body. What is a key flaw in this argument?",
            options: [
              "Hormones cannot reach cells in the brain",
              "The hormonal system lacks the speed and precision needed for rapid, localised responses such as reflexes",
              "The nervous system also travels in the bloodstream, so there is no difference",
              "Hormones are too large to enter cells and therefore have no effect",
            ],
            answerIndex: 1,
            explanation:
              "The hormonal system's broad reach is useful for long-term or widespread responses (e.g. puberty, blood glucose regulation) but makes it poorly suited for rapid, specific responses. A reflex withdrawal takes ~50 ms; a hormonal response could take seconds or longer — too slow to prevent injury. Each system is adapted for different purposes.",
            difficulty: "challenge",
            hints: [
              "Think of a situation where you need a FAST, SPECIFIC response — which system handles that?",
              "Hormones reaching every cell is an advantage for some tasks but a disadvantage for precision.",
              "The question tests whether you understand each system's limitations, not just its strengths.",
            ],
            strategy:
              "Evaluate questions: always argue BOTH sides before concluding. Here — hormonal system advantages and limits vs. nervous system advantages.",
            guideRef: "Nervous vs Hormonal Control and Plant Tropisms",
          },
          {
            id: "bio-coordination-bm4-08",
            question:
              "A gardener notices that plants on a windowsill always grow towards the window. She rotates the plant 180°. After one week, the plant has bent back towards the window. What does this demonstrate?",
            options: [
              "The plant has a memory and prefers that direction",
              "Phototropism is a continuous directional growth response driven by current light direction",
              "The plant is negatively geotropic and therefore grows upwards and sideways",
              "Auxin production increases permanently once the plant is placed near a window",
            ],
            answerIndex: 1,
            explanation:
              "This demonstrates positive phototropism: the shoot grows towards the light source. When rotated, the new light direction creates a new auxin gradient, causing new differential elongation. The plant 'bends back' because it is continually responding to the current stimulus, not a remembered one.",
            difficulty: "core",
            hints: [
              "Tropisms are responses to CURRENT stimuli — not stored information.",
              "After rotation, the light now comes from a different angle — which side of the shoot is now shaded?",
              "New shaded side → more auxin → more elongation → bending towards light again.",
            ],
            guideRef: "Nervous vs Hormonal Control and Plant Tropisms",
          },
          {
            id: "bio-coordination-bm4-09",
            question:
              "A student tests a hypothesis: 'Auxin is produced in the shoot tip.' She removes the tip and observes no further growth. She then replaces the tip — growth resumes. Which additional control experiment would strengthen the conclusion?",
            options: [
              "Repeat the experiment with roots instead of shoots",
              "Replace the tip with an agar block containing auxin extracted from the tip and observe resumed growth",
              "Grow another seedling in the dark to compare growth rates",
              "Cut the shoot at the base instead of the tip to confirm auxin is only at the top",
            ],
            answerIndex: 1,
            explanation:
              "Replacing the tip with an auxin-containing agar block demonstrates that it is the CHEMICAL (auxin) in the tip, not the tip tissue itself, that causes growth. This controls for any physical effect of the tip and isolates the chemical as the active agent — a key scientific principle of identifying the variable.",
            difficulty: "challenge",
            hints: [
              "What is the difference between 'the tip causes growth' and 'a chemical in the tip causes growth'?",
              "A control experiment isolates the VARIABLE being tested — here, the chemical vs. the tissue.",
              "If growth resumes with the auxin agar but not plain agar, that proves the chemical is responsible.",
            ],
            strategy:
              "For experimental design: always ask — 'what exactly am I testing?' Then design a control that differs by ONLY that one variable.",
            guideRef: "Nervous vs Hormonal Control and Plant Tropisms",
          },
          {
            id: "bio-coordination-bm4-10",
            question:
              "A doctor tests a patient's reflexes with a tendon hammer. The knee-jerk reflex is absent. Which of the following could explain this? (Select the most precise answer.)",
            options: [
              "Damage to the conscious region of the brain, which is required to initiate every simple spinal reflex arc",
              "Damage to the sensory or motor neurones in the reflex arc for that reflex, or damage within the spinal cord at that level",
              "A general hormonal imbalance from the pituitary gland that selectively stops only the knee-jerk reflex",
              "Excess insulin secreted by the pancreas lowering blood glucose and stopping only the thigh extensor muscle",
            ],
            answerIndex: 1,
            explanation:
              "A reflex arc is a local circuit: damage anywhere in the arc (sensory neurone, synapse in the spinal cord, motor neurone, or the neuromuscular junction) abolishes the reflex. Brain damage affects voluntary movement but not spinal reflexes (they can actually become exaggerated). Hormonal causes would not selectively eliminate one reflex.",
            difficulty: "challenge",
            hints: [
              "The knee-jerk reflex arc runs through the lumbar spinal cord — the brain is not part of the reflex.",
              "Trace the arc: where could damage block the signal?",
              "Brain damage causes exaggerated reflexes (upper motor neuron lesion), not absent ones.",
            ],
            strategy:
              "Absent reflex = lower motor neuron lesion (arc is broken). Exaggerated reflex = upper motor neuron lesion (brain/cord control is lost). This synoptic link connects biology to clinical medicine.",
            guideRef: "Reflex Arcs",
          },
        ],
      },
    ],
    qaPapers: [
      // ── QA PAPER 1 ── neurone types, synapse, reflex arc, eye structure
      {
        id: "bio-coordination-bankqa-1",
        title: "Question Bank — Structured Paper 1",
        description: "Neurone types, synapse, reflex arc, and eye structure.",
        questions: [
          {
            id: "bio-coordination-bq1-01",
            question:
              "State the THREE types of neurone found in the nervous system and give the direction of impulse travel for each. [3]",
            marks: 3,
            modelAnswer:
              "Sensory neurones carry impulses FROM receptors TO the CNS. Relay neurones carry impulses WITHIN the CNS (connecting sensory to motor pathways). Motor neurones carry impulses FROM the CNS TO effectors (muscles or glands).",
            markScheme: [
              "Sensory neurone — from receptor to CNS (1)",
              "Relay neurone — within the CNS / connects sensory to motor (1)",
              "Motor neurone — from CNS to effector/muscle/gland (1)",
            ],
            difficulty: "warmup",
            guideRef: "The Human Nervous System",
          },
          {
            id: "bio-coordination-bq1-02",
            question:
              "Describe the structure and function of the myelin sheath. [3]",
            marks: 3,
            modelAnswer:
              "The myelin sheath is a fatty (lipid) insulating layer that wraps around the axon of many neurones. It is produced by Schwann cells. It insulates the axon electrically, so the nerve impulse cannot leak across the membrane between gaps (nodes of Ranvier). This allows saltatory conduction — the impulse jumps from node to node — greatly increasing the speed of transmission.",
            markScheme: [
              "Fatty / lipid insulating layer around the axon (1)",
              "Wraps round the axon in layers / made by Schwann cells / has gaps called nodes of Ranvier (1)",
              "Insulates axon / prevents ion leakage across membrane (1)",
              "Saltatory conduction / impulse jumps between nodes of Ranvier (1)",
              "Increases speed of impulse transmission (can replace saltatory conduction point) (1)",
            ],
            commonError:
              "Many students say myelin 'carries' the impulse — it does not. It insulates the axon so the impulse can jump between the gaps (nodes of Ranvier) more quickly.",
            difficulty: "core",
            hints: [
              "Think about what the sheath is MADE of — what does fat do to electricity?",
              "Where are the gaps in the myelin sheath and what happens there?",
              "What would transmission look like WITHOUT myelin — slower or faster?",
            ],
            guideRef: "The Human Nervous System",
          },
          {
            id: "bio-coordination-bq1-03",
            question:
              "A student pricks their finger on a pin. Describe the reflex arc that causes them to pull their hand away, naming the structures involved in the correct order. [5]",
            marks: 5,
            modelAnswer:
              "1. The pin is the stimulus. 2. Pain/pressure receptors in the skin of the finger detect the stimulus. 3. A sensory neurone carries the impulse from the receptor to the spinal cord (CNS). 4. In the spinal cord, a relay neurone receives the impulse and passes it on. 5. A motor neurone carries the impulse from the spinal cord to the effector. 6. The effector (arm muscle / biceps) contracts. 7. The response is the hand being pulled away.",
            markScheme: [
              "Stimulus: sharp object / pin (1)",
              "Receptor in skin detects stimulus (1)",
              "Sensory neurone carries impulse to spinal cord / CNS (1)",
              "Relay neurone in spinal cord (1)",
              "Motor neurone carries impulse from spinal cord to effector (1)",
              "Effector is a muscle / muscle contracts / arm pulled away (1)",
            ],
            commonError:
              "Students frequently omit the relay neurone or place it outside the spinal cord. Relay neurones are always within the CNS.",
            difficulty: "warmup",
            hints: [
              "Write out the sequence: stimulus → receptor → ... → response",
              "There are three types of neurone — make sure all three appear in your answer.",
              "Where exactly does the relay neurone sit?",
            ],
            guideRef: "Reflex Arcs",
          },
          {
            id: "bio-coordination-bq1-04",
            question:
              "Explain why reflexes are FASTER than voluntary responses. [3]",
            marks: 3,
            modelAnswer:
              "Reflexes are faster because the nerve impulse travels via the spinal cord rather than up to the brain. This means fewer synapses are involved in the reflex arc compared with a voluntary pathway. Each synapse introduces a delay because neurotransmitter must be released, diffuse across the cleft, and trigger a new impulse. Fewer synapses means less total delay, so the reflex response happens sooner.",
            markScheme: [
              "Reflex arc goes through spinal cord, not the brain / bypasses cerebral cortex (1)",
              "Fewer synapses in the reflex arc / shorter route for the impulse (1)",
              "Each synapse introduces a delay (neurotransmitter release / diffusion) / no time needed for the brain to process and decide (1)",
            ],
            commonError:
              "Students often say 'impulses travel faster in reflexes.' This is not accurate — conduction speed along the axon is the same. The difference is in the NUMBER of synapses and absence of brain processing.",
            difficulty: "core",
            hints: [
              "Draw the voluntary pathway vs. the reflex pathway — how many synapses does each have?",
              "Why does a synapse slow things down?",
              "What does the brain do during a voluntary action that the reflex skips?",
            ],
            guideRef: "Reflex Arcs",
          },
          {
            id: "bio-coordination-bq1-05",
            question:
              "Describe how a nerve impulse is transmitted across a synapse. [4]",
            marks: 4,
            modelAnswer:
              "An electrical impulse arrives at the pre-synaptic knob (terminal bouton). Vesicles containing neurotransmitter fuse with the pre-synaptic membrane and release neurotransmitter into the synaptic cleft. The neurotransmitter diffuses across the cleft and binds to specific receptor proteins on the post-synaptic membrane. This triggers a new electrical impulse in the post-synaptic neurone. The neurotransmitter is then broken down by enzymes or re-absorbed into the pre-synaptic neurone.",
            markScheme: [
              "Electrical impulse arrives at pre-synaptic knob (1)",
              "Neurotransmitter released from vesicles into synaptic cleft (1)",
              "Neurotransmitter diffuses across cleft (1)",
              "Binds to receptors on post-synaptic membrane (1)",
              "New electrical impulse generated in post-synaptic neurone (1)",
              "Neurotransmitter broken down / recycled (credit, not required for full marks)",
            ],
            commonError:
              "Students often say 'electricity crosses the gap' — it does not. The electrical signal stops at the pre-synaptic membrane; only the CHEMICAL (neurotransmitter) crosses the gap.",
            difficulty: "core",
            hints: [
              "Which side releases the chemical? Which side receives it?",
              "What is inside the vesicles in the pre-synaptic knob?",
              "How does the neurotransmitter cross the gap — active transport, or diffusion?",
              "What happens to the neurotransmitter after it has done its job?",
            ],
            guideRef: "Reflex Arcs",
          },
          {
            id: "bio-coordination-bq1-06",
            question:
              "Name and describe the function of FOUR named structures visible in a cross-section of the human eye. [4]",
            marks: 4,
            modelAnswer:
              "1. Cornea — transparent layer at the front; performs most (~70%) of the light refraction, bending light as it enters the eye. 2. Lens — transparent, biconvex structure behind the iris; fine-tunes focusing (accommodation) by changing shape. 3. Retina — inner layer at the back; contains photoreceptor cells (rods and cones) that convert light into electrical impulses. 4. Iris — coloured ring of muscle; controls the size of the pupil (the hole at its centre) to regulate how much light enters.",
            markScheme: [
              "Cornea — refracts / bends light entering the eye (1)",
              "Lens — focuses light / changes shape for accommodation (1)",
              "Retina — contains photoreceptors / rods and cones / converts light to nerve impulses (1)",
              "Iris — controls pupil size / regulates amount of light entering (1)",
              "Accept also: sclera (white protective layer), choroid (absorbs stray light), optic nerve (carries impulses to brain), ciliary body/muscles (control lens shape) — 1 mark each for correct name + function",
            ],
            difficulty: "warmup",
            guideRef: "The Eye and Pupil Reflex",
          },
          {
            id: "bio-coordination-bq1-07",
            question:
              "Explain the difference between rods and cones in the retina, including their distribution and the conditions under which each type functions best. [4]",
            marks: 4,
            modelAnswer:
              "Rod cells are sensitive to low light intensity and give black-and-white (monochromatic) vision. They are distributed across the entire retina except the fovea, and are most numerous in the periphery. Cone cells require bright light to function and provide colour vision; they contain different photopigments sensitive to red, green, or blue wavelengths. Cones are concentrated at the fovea (the area of sharpest vision, directly in line with the line of sight). At night, only rods are active, so colours cannot be distinguished.",
            markScheme: [
              "Rods: sensitive to low light / dim light (1)",
              "Rods: black and white / no colour discrimination (1)",
              "Cones: require bright light / high light intensity (1)",
              "Cones: colour vision / different types for different wavelengths (1)",
              "Distribution: cones concentrated at the fovea / rods spread over the rest of the retina (1)",
            ],
            commonError:
              "Students often say 'rods see at night' without clarifying that they only give monochromatic vision. In exams, always state what type of vision each cell provides.",
            difficulty: "core",
            hints: [
              "Think about why you can't see colour in a very dark room.",
              "Where is your central vision sharpest? That's the fovea — which cells are there?",
              "Three types of cone = three primary colours of light.",
            ],
            guideRef: "The Eye and Pupil Reflex",
          },
          {
            id: "bio-coordination-bq1-08",
            question:
              "A student views a nearby book, then looks up at a distant mountain. Describe the changes that occur in the eye to focus on each object. [5]",
            marks: 5,
            modelAnswer:
              "For the nearby book: ciliary muscles contract → the ciliary body ring becomes smaller → suspensory ligaments slacken (go slack) → the elastic lens is no longer stretched and recoils to a thicker, more curved shape → greater refraction bends light from the close source onto the retina. For the distant mountain: ciliary muscles relax → the ciliary body ring expands → suspensory ligaments are pulled taut (tighten) → the lens is stretched and becomes thinner and flatter → less refraction is needed because light from a distant source arrives nearly parallel.",
            markScheme: ["Near object: ciliary muscles CONTRACT (1)","Suspensory ligaments slacken / go slack (1)","Lens becomes fatter / thicker / more curved (1)","Distant object: ciliary muscles RELAX (1)","Suspensory ligaments tighten / become taut (1)","Lens becomes thinner / flatter / less curved (1)","Light is refracted more for the near object / less for the distant object (1)"],
            commonError:
              "The most common error is reversing the lens shape. Near vision requires a FATTER lens (more converging power). Students often confuse 'ciliary muscles contract' with 'ligaments tighten' — they are opposite: contraction shrinks the ring, which SLACKENS the ligaments.",
            difficulty: "challenge",
            hints: [
              "Ciliary muscles form a ring. What happens to the ring's diameter when the muscles CONTRACT?",
              "If the ring shrinks, are the ligaments pulled tight or do they go slack?",
              "Slack ligaments → no tension on lens → lens pings back to natural shape. Is that fat or flat?",
              "Near object needs MORE bending power — which lens shape gives more refraction?",
            ],
            strategy:
              "Always derive the answer by tracing the mechanical chain: muscle state → ring diameter → ligament tension → lens shape → refractive power. Never try to memorise isolated facts.",
            guideRef: "The Eye and Pupil Reflex",
          },
          {
            id: "bio-coordination-bq1-09",
            question:
              "Explain why transmission at a synapse can ONLY occur in one direction. [2]",
            marks: 2,
            modelAnswer:
              "Neurotransmitter is only produced and released from vesicles in the pre-synaptic membrane (knob). Receptor proteins that respond to the neurotransmitter are only present on the post-synaptic membrane. Because only the pre-synaptic side can release the chemical and only the post-synaptic side can receive it, the signal can only travel in one direction.",
            markScheme: [
              "Neurotransmitter released only from pre-synaptic membrane / vesicles (1)",
              "Receptors for neurotransmitter only on post-synaptic membrane (1)",
            ],
            difficulty: "core",
            hints: [
              "Which side has the vesicles of neurotransmitter?",
              "Which side has the receptor proteins?",
            ],
            guideRef: "Reflex Arcs",
          },
          {
            id: "bio-coordination-bq1-10",
            question:
              "A patient is given a drug that blocks the breakdown of neurotransmitter in synapses. Predict and explain the effect on nervous system signalling. [3]",
            marks: 3,
            modelAnswer:
              "If neurotransmitter is not broken down, it will remain in the synaptic cleft and continue to bind to receptors on the post-synaptic membrane. This means the post-synaptic neurone will be continuously stimulated — nerve impulses will keep being generated even without a new stimulus. Muscles or glands will be over-activated. This could lead to continuous muscle contractions (spasms) or overstimulation of glands.",
            markScheme: [
              "Neurotransmitter remains in synaptic cleft / not removed (1)",
              "Post-synaptic neurone continuously stimulated / repeated impulses generated (1)",
              "Effector (muscle/gland) over-activated / continuous contraction / spasm (1)",
            ],
            commonError:
              "Students often stop at 'more neurotransmitter in the cleft' without explaining the consequence for signalling. Always trace the effect through to the effector.",
            difficulty: "challenge",
            hints: [
              "What is the normal fate of neurotransmitter after it has triggered the post-synaptic impulse?",
              "If it cannot be broken down, it stays in the cleft — what happens when it stays bound to receptors?",
              "Continuous stimulation → continuous firing → what does that mean for muscles?",
            ],
            strategy:
              "Pharmacology questions: trace the drug effect through the normal mechanism, step by step. The drug blocks step X → therefore Y cannot happen → therefore Z is the consequence.",
            guideRef: "Reflex Arcs",
          },
        ],
      },

      // ── QA PAPER 2 ── pupil reflex, accommodation, adrenaline, blood glucose
      {
        id: "bio-coordination-bankqa-2",
        title: "Question Bank — Structured Paper 2",
        description:
          "Pupil reflex, accommodation, adrenaline, and blood glucose regulation.",
        questions: [
          {
            id: "bio-coordination-bq2-01",
            question:
              "Describe the pupil reflex when a bright light is shone into the eye. Include the pathway of the reflex and the muscle actions involved. [5]",
            marks: 5,
            modelAnswer:
              "Bright light is detected by photoreceptors (rods and cones) in the retina. The sensory signal travels via the optic nerve to the brain stem. A motor signal is sent via the oculomotor nerve to the circular muscles of the iris. The circular muscles contract, and the radial muscles relax. This makes the pupil smaller (constricts), reducing the amount of light entering the eye and protecting the retina.",
            markScheme: [
              "Light detected by photoreceptors / retina (1)",
              "Signal travels via optic nerve to brain (stem) (1)",
              "Circular (constrictor) muscles of iris contract (1)",
              "Radial (dilator) muscles relax (1)",
              "Pupil constricts / becomes smaller (1)",
              "Reduces light entering / protects retina (1)",
            ],
            difficulty: "core",
            hints: [
              "Name the sensory nerve that carries the signal from the eye to the brain.",
              "The iris has two sets of muscles — which set makes the pupil smaller?",
              "Think of the circular muscle as a drawstring around the pupil.",
            ],
            guideRef: "The Eye and Pupil Reflex",
          },
          {
            id: "bio-coordination-bq2-02",
            question:
              "Explain how the body responds when blood glucose concentration rises above normal after a meal. [4]",
            marks: 4,
            modelAnswer:
              "The rise in blood glucose is detected by beta cells in the islets of Langerhans in the pancreas. These cells secrete insulin into the blood. Insulin travels in the blood to target cells (liver, muscle, and fat cells). It causes cells to take up glucose by increasing the rate of glucose absorption. In the liver, insulin promotes glycogenesis — the conversion of glucose into glycogen for storage. As a result, blood glucose concentration falls back to normal.",
            markScheme: [
              "Rise detected by the pancreas (beta cells / islets of Langerhans not needed) (1)",
              "Insulin secreted / released into blood (1)",
              "Glucose uptake by cells increased / cells absorb more glucose (1)",
              "Liver converts glucose to glycogen / glycogenesis (1)",
              "Blood glucose returns to / falls back towards normal (1)",
            ],
            difficulty: "warmup",
            guideRef: "Hormonal Control and Blood Glucose Regulation",
          },
          {
            id: "bio-coordination-bq2-03",
            question:
              "Explain how the body responds when blood glucose concentration falls below normal during prolonged exercise. [4]",
            marks: 4,
            modelAnswer:
              "Low blood glucose is detected by alpha cells in the islets of Langerhans in the pancreas. Alpha cells secrete glucagon into the blood. Glucagon travels to the liver and stimulates glycogenolysis — the breakdown of stored glycogen into glucose. Glucose is released from the liver into the bloodstream, raising blood glucose concentration back towards normal.",
            markScheme: [
              "Fall detected by the pancreas (alpha cells / islets of Langerhans not needed) (1)",
              "Glucagon secreted / released (1)",
              "Glucagon stimulates liver to break down glycogen (glycogenolysis) (1)",
              "Glucose released into blood (1)",
              "Blood glucose returns to / rises towards normal (1)",
            ],
            commonError:
              "Students often say insulin is released when glucose is low — this is the opposite. Low glucose → glucagon (from alpha cells). High glucose → insulin (from beta cells).",
            difficulty: "core",
            hints: [
              "Low glucose needs to go UP — which hormone raises blood glucose?",
              "Alpha or beta cells — which type releases glucagon?",
              "Glycogen is stored in the liver — what enzyme process converts it back to glucose?",
            ],
            guideRef: "Hormonal Control and Blood Glucose Regulation",
          },
          {
            id: "bio-coordination-bq2-04",
            question:
              "Describe what is meant by negative feedback and explain how it applies to blood glucose regulation. [4]",
            marks: 4,
            modelAnswer:
              "Negative feedback is a control mechanism in which a deviation from the normal level (set point) triggers a response that opposes the change and returns the variable back to the set point. In blood glucose regulation: if blood glucose rises, insulin is secreted and brings it back down. If blood glucose falls, glucagon is secreted and brings it back up. In both cases, the response OPPOSES the original change, maintaining blood glucose within a narrow normal range.",
            markScheme: [
              "Definition: deviation from set point triggers response that opposes the change (1)",
              "Returns variable to set point / normal level (1)",
              "Applied example: high glucose → insulin released → glucose lowered (1)",
              "Applied example: low glucose → glucagon released → glucose raised (1)",
            ],
            difficulty: "core",
            hints: [
              "'Negative' means the response is OPPOSITE to the change.",
              "Write it as: IF [deviation] THEN [response] → [returns to normal].",
              "Positive feedback would amplify the change — that is not what homeostasis does.",
            ],
            guideRef: "Hormonal Control and Blood Glucose Regulation",
          },
          {
            id: "bio-coordination-bq2-05",
            question:
              "Describe the symptoms of uncontrolled Type 1 diabetes and explain why each symptom occurs. [4]",
            marks: 4,
            modelAnswer:
              "1. Frequent urination and excessive thirst: blood glucose is so high that the kidneys cannot reabsorb all of it. Glucose in the filtrate draws water out by osmosis, producing large volumes of urine containing glucose. Loss of water causes dehydration and thirst. 2. Extreme tiredness and weight loss: without insulin, cells cannot absorb glucose for respiration. The body breaks down fat and muscle protein as alternative fuels, causing weight loss and fatigue.",
            markScheme: [
              "High blood glucose / hyperglycaemia as the root cause (1)",
              "Glucose in urine / frequent urination (1)",
              "Thirst / dehydration (linked to water loss in urine) (1)",
              "Cells cannot absorb glucose → fatigue / tiredness (1)",
              "Fat / protein breakdown → weight loss (1)",
            ],
            commonError:
              "Students describe symptoms without explaining WHY they occur. For a 4-mark question, you must link each symptom to its mechanism.",
            difficulty: "challenge",
            hints: [
              "Start with what DOESN'T happen (glucose isn't absorbed) — then trace the consequences.",
              "Why does glucose in the filtrate cause more urine? Think osmosis.",
              "If cells can't use glucose, what do they use instead? What are the consequences?",
            ],
            strategy:
              "Mechanism → symptom chains. For each symptom: state the abnormality first, then explain the mechanism, then name the symptom.",
            guideRef: "Hormonal Control and Blood Glucose Regulation",
          },
          {
            id: "bio-coordination-bq2-06",
            question:
              "Explain why adrenaline is described as preparing the body for 'fight or flight'. Give THREE specific effects of adrenaline on the body. [4]",
            marks: 4,
            modelAnswer:
              "Adrenaline is released by the adrenal glands when a person perceives a threat or stress. It rapidly prepares the body to either fight or run away. Three effects: 1. Increases heart rate — pumps oxygenated blood to muscles faster so they can work harder. 2. Raises blood glucose — stimulates glycogenolysis in the liver, providing more fuel for cellular respiration in muscles and the brain. 3. Dilates bronchioles — widens the airways to increase oxygen uptake per breath, supplying more oxygen to muscles.",
            markScheme: ["Released in response to stress / fear / danger, so the body is ready to fight or run away (naming the adrenal glands is not needed) (1)","First effect: faster heart rate / more glucose in the blood (from glycogen in the liver) / wider airways (bronchioles) / faster or deeper breathing / more blood sent to the muscles and less to the gut / wider pupils (1)","Second, different effect: faster heart rate / more glucose in the blood (from glycogen in the liver) / wider airways (bronchioles) / faster or deeper breathing / more blood sent to the muscles and less to the gut / wider pupils (1)","Third, different effect: faster heart rate / more glucose in the blood (from glycogen in the liver) / wider airways (bronchioles) / faster or deeper breathing / more blood sent to the muscles and less to the gut / wider pupils (1)"],
            difficulty: "warmup",
            guideRef: "Hormonal Control and Blood Glucose Regulation",
          },
          {
            id: "bio-coordination-bq2-07",
            question:
              "Compare how insulin and glucagon together maintain blood glucose within normal limits. Your answer should refer to both hormones. [5]",
            marks: 5,
            modelAnswer:
              "Insulin and glucagon are both produced by islet cells in the pancreas and work antagonistically (in opposition) to keep blood glucose stable. When blood glucose is HIGH, beta cells release insulin. Insulin causes body cells to absorb more glucose and the liver to convert glucose to glycogen (glycogenesis) → blood glucose falls. When blood glucose is LOW, alpha cells release glucagon. Glucagon causes the liver to convert glycogen to glucose (glycogenolysis) → blood glucose rises. Together, these opposing hormones form a negative feedback system maintaining blood glucose near 5 mmol/dm³ (90 mg per 100 cm³).",
            markScheme: [
              "Both produced in pancreas / islets of Langerhans (1)",
              "High glucose → insulin released (beta cells not needed) (1)",
              "Insulin: cells absorb glucose / glycogenesis in liver → glucose falls (1)",
              "Low glucose → glucagon released (alpha cells not needed) (1)",
              "Glucagon: glycogenolysis in liver → glucose rises (1)",
              "Reference to negative feedback / antagonistic / opposing action (1)",
            ],
            difficulty: "core",
            hints: [
              "Structure your answer: HIGH glucose paragraph, then LOW glucose paragraph.",
              "Name the organ that makes both hormones. (Alpha and beta cells are extra detail, not needed for the marks.)",
              "Name the process in the liver for each hormone (glycogenesis / glycogenolysis).",
              "Conclude with 'negative feedback' to get the quality mark.",
            ],
            guideRef: "Hormonal Control and Blood Glucose Regulation",
          },
          {
            id: "bio-coordination-bq2-08",
            question:
              "A patient is found to have blood glucose of 14 mmol/L (normal ~5 mmol/L) after fasting. Suggest and explain ONE possible diagnosis, and describe ONE test that could confirm it. [3]",
            marks: 3,
            modelAnswer:
              "Possible diagnosis: Type 2 diabetes (or Type 1 diabetes — accept either with justification). In Type 2 diabetes, body cells become resistant to insulin, so glucose cannot be absorbed efficiently even when insulin is present — blood glucose remains elevated. Confirmation test: urine dipstick test for glucose (glucose should not be present in urine in a healthy individual; its presence is called glycosuria and indicates blood glucose exceeded the renal threshold).",
            markScheme: [
              "Named diagnosis: diabetes (Type 1 or Type 2, accept either) (1)",
              "Explanation: pancreas insufficient insulin / cells resistant to insulin → glucose remains in blood (1)",
              "Test: urine test for glucose / glucose tolerance test / blood glucose measurement over time (1)",
            ],
            commonError:
              "Students forget to explain the mechanism behind the elevated glucose — don't just name the condition, explain WHY glucose is high.",
            difficulty: "challenge",
            hints: [
              "Normal fasting glucose is about 4–6 mmol/L. 14 is very high — what condition causes this?",
              "Type 1 vs Type 2: what is the fundamental difference?",
              "How do we test for diabetes? Think about glucose appearing where it shouldn't.",
            ],
            strategy:
              "For clinical-scenario questions: (1) identify the abnormality, (2) name the condition, (3) explain the mechanism, (4) suggest a test.",
            guideRef: "Hormonal Control and Blood Glucose Regulation",
          },
          {
            id: "bio-coordination-bq2-09",
            question:
              "Explain why a person with Type 1 diabetes must inject insulin rather than taking it as a tablet. [2]",
            marks: 2,
            modelAnswer:
              "Insulin is a protein hormone. If taken orally (as a tablet), it would be digested by protease enzymes in the stomach and small intestine into amino acids and would therefore lose its hormonal activity before reaching the bloodstream. Injection delivers insulin directly into the blood (or subcutaneous tissue), bypassing the digestive system.",
            markScheme: [
              "Insulin is a protein / would be digested by proteases if swallowed (1)",
              "Injection bypasses digestion / delivers insulin directly into blood / subcutaneous tissue (1)",
            ],
            difficulty: "core",
            hints: [
              "What happens to proteins in the digestive system?",
              "Why does the route of administration matter for a protein drug?",
            ],
            guideRef: "Hormonal Control and Blood Glucose Regulation",
          },
          {
            id: "bio-coordination-bq2-10",
            question:
              "Describe the role of the liver in blood glucose regulation. [3]",
            marks: 3,
            modelAnswer:
              "The liver acts as a buffer for blood glucose. When blood glucose is high (after a meal), insulin stimulates hepatocytes (liver cells) to convert excess glucose into glycogen for storage — this is glycogenesis. When blood glucose is low (during fasting or exercise), glucagon stimulates the liver to break down glycogen into glucose — glycogenolysis — and release it into the blood. The liver therefore stores glucose when it is in excess and releases it when needed.",
            markScheme: [
              "Liver stores glucose as glycogen / glycogenesis when glucose is high (1)",
              "Liver releases glucose by breaking down glycogen / glycogenolysis when glucose is low (1)",
              "Acts under control of insulin (glycogenesis) and glucagon (glycogenolysis) (1)",
            ],
            difficulty: "core",
            hints: [
              "Think of the liver as a glucose buffer — it absorbs excess and releases deficit.",
              "Two processes — one for storing, one for releasing. Name both.",
              "Which hormone controls each process?",
            ],
            guideRef: "Hormonal Control and Blood Glucose Regulation",
          },
        ],
      },

      // ── QA PAPER 3 ── homeostasis, temperature control
      {
        id: "bio-coordination-bankqa-3",
        title: "Question Bank — Structured Paper 3",
        description:
          "Homeostasis, temperature control, sweating, and thermoregulation.",
        questions: [
          {
            id: "bio-coordination-bq3-01",
            question:
              "Define homeostasis and give TWO variables (other than body temperature) that are regulated in the human body. [3]",
            marks: 3,
            modelAnswer:
              "Homeostasis is the maintenance of a stable internal environment within the organism despite changes in external conditions. Two variables regulated: blood glucose concentration; water content of the blood (osmoregulation). (Also accept: blood pH, carbon dioxide concentration, ion concentration.)",
            markScheme: [
              "Homeostasis: maintenance of constant / stable internal environment (1)",
              "Variable 1: blood glucose (1)",
              "Variable 2: water content / osmotic concentration / blood pH / CO₂ concentration (1)",
            ],
            difficulty: "warmup",
            guideRef: "Homeostasis: Temperature Control",
          },
          {
            id: "bio-coordination-bq3-02",
            question:
              "Explain why maintaining a constant body temperature of approximately 37°C is important for enzyme function. [4]",
            marks: 4,
            modelAnswer:
              "Enzymes are proteins with a specific 3-D shape, including the active site. They have an optimum temperature at which the rate of reaction is greatest. At 37°C, most human enzymes work at or near their optimum, maximising the rate of metabolic reactions. If temperature rises significantly above 37°C, the enzyme is denatured — hydrogen bonds and other interactions maintaining its tertiary structure break down, permanently altering the shape of the active site. Substrate molecules can no longer fit (complementarity is lost) and catalysis ceases. If temperature falls significantly below 37°C, molecules have less kinetic energy, enzyme-substrate collisions are less frequent, and metabolic rates slow dangerously.",
            markScheme: [
              "Enzymes have an optimum temperature (37°C for human enzymes) (1)",
              "Above optimum: denaturation / active site shape changes / tertiary structure disrupted (1)",
              "Substrate no longer fits / loss of complementarity / reduced catalysis (1)",
              "Below optimum: less kinetic energy / fewer enzyme-substrate collisions / slower reaction rate (1)",
            ],
            commonError:
              "Students often say enzymes are 'killed' or 'destroyed' above optimum — use 'denatured' and explain the structural change. Also, low temperature does not denature enzymes; it reduces collision frequency.",
            difficulty: "core",
            hints: [
              "Two scenarios: too hot and too cold — explain each separately.",
              "What does denaturation mean at the molecular level?",
              "For low temperature, think about kinetic energy and collision theory.",
            ],
            guideRef: "Homeostasis: Temperature Control",
          },
          {
            id: "bio-coordination-bq3-03",
            question:
              "Describe THREE physiological responses that occur when the body becomes too HOT. [3]",
            marks: 3,
            modelAnswer:
              "1. Vasodilation: arterioles near the skin surface widen, bringing more blood to the surface so heat is lost by radiation and convection. 2. Sweating: sweat glands produce more sweat; as sweat evaporates from the skin surface, latent heat is removed from the skin, cooling it. 3. Hairs lie flat (erector muscles relax): this reduces the thickness of the insulating air layer trapped near the skin, allowing more heat to escape.",
            markScheme: [
              "Vasodilation of skin arterioles (+ explanation of heat loss) (1)",
              "Increased sweating / evaporation cools skin (1)",
              "Hairs lie flat / reduced insulation (1)",
              "Accept: other valid physiological cooling response (1)",
            ],
            difficulty: "warmup",
            guideRef: "Homeostasis: Temperature Control",
          },
          {
            id: "bio-coordination-bq3-04",
            question:
              "Describe THREE physiological responses that occur when the body becomes too COLD. [3]",
            marks: 3,
            modelAnswer:
              "1. Vasoconstriction: arterioles near the skin surface narrow, reducing blood flow to the skin, minimising heat loss to the environment. 2. Shivering: rapid involuntary skeletal muscle contractions generate heat as a by-product of ATP use in the muscles. 3. Hairs stand on end (erector pili muscles contract): in humans this creates goosebumps; in furry animals, trapped air provides extra insulation.",
            markScheme: [
              "Vasoconstriction of skin arterioles / reduced blood to skin (+ reduces heat loss) (1)",
              "Shivering / involuntary muscle contractions generate heat (1)",
              "Hair erection / erector pili contract / increased insulation (1)",
            ],
            difficulty: "warmup",
            guideRef: "Homeostasis: Temperature Control",
          },
          {
            id: "bio-coordination-bq3-05",
            question:
              "Explain, in terms of physics, how sweating cools the body. [3]",
            marks: 3,
            modelAnswer:
              "Sweat (which is mainly water) is secreted onto the skin surface by sweat glands. The water molecules in sweat have a range of kinetic energies. The molecules with the highest kinetic energy escape from the liquid as vapour (evaporation). This removes the most energetic molecules from the skin surface. Because those molecules carry more thermal energy, the average kinetic energy (and therefore temperature) of the remaining liquid and the skin falls. This process is called evaporative cooling — it uses the latent heat of vaporisation, removing heat from the skin.",
            markScheme: [
              "Water evaporates from skin surface (1)",
              "Evaporation requires energy / latent heat of vaporisation removed from skin (1)",
              "Skin temperature falls / cooling effect on skin and blood beneath it (1)",
              "Reference to high-energy molecules escaping (credit for depth of explanation)",
            ],
            difficulty: "core",
            hints: [
              "Think about stepping out of a pool on a windy day.",
              "Why does evaporation cause cooling — which molecules escape?",
              "What is 'latent heat of vaporisation'?",
            ],
            guideRef: "Homeostasis: Temperature Control",
          },
          {
            id: "bio-coordination-bq3-06",
            question:
              "Explain the role of the hypothalamus in temperature regulation, using the concept of negative feedback. [4]",
            marks: 4,
            modelAnswer:
              "The hypothalamus is the thermoregulatory centre in the brain. It contains thermosensitive neurons that directly monitor the temperature of blood flowing through it. The hypothalamus acts as the set point (approximately 37°C). If blood temperature rises above the set point, the hypothalamus triggers cooling responses (vasodilation, sweating, hairs flat). If blood temperature falls below the set point, it triggers warming responses (vasoconstriction, shivering, hairs erect). In both cases, the response OPPOSES the original change, returning temperature towards 37°C — this is negative feedback.",
            markScheme: [
              "Hypothalamus monitors blood temperature / contains thermoreceptors (1)",
              "Acts as set point / reference for 37°C (1)",
              "Deviation triggers corrective response that opposes the change (1)",
              "Named cooling OR warming responses correctly linked to high or low temperature (1)",
              "Explicit mention of negative feedback (quality mark) (1)",
            ],
            difficulty: "core",
            hints: [
              "Where exactly is the hypothalamus and how does it detect temperature?",
              "What is the 'set point'?",
              "For negative feedback, always state: deviation → response → return to set point.",
            ],
            guideRef: "Homeostasis: Temperature Control",
          },
          {
            id: "bio-coordination-bq3-07",
            question:
              "A marathon runner collapses on a hot day. Their core temperature is 40.5°C. Explain the dangers of this situation and the physiological processes that should have been working to prevent it. [5]",
            marks: 5,
            modelAnswer:
              "A core temperature of 40.5°C (heatstroke) is dangerous because enzyme denaturation begins above approximately 40–41°C. Enzymes controlling metabolic pathways begin to lose their tertiary structure, active sites change shape, and reactions slow or stop — this is life-threatening if it affects heart muscle, the brain, or other vital organs. The physiological cooling responses that should have been active: (1) Vasodilation — more blood at the skin surface to radiate heat; (2) Sweating — evaporation of sweat removes latent heat; (3) Hairs lying flat — reduced insulation. In the marathon runner, these mechanisms were overwhelmed because the rate of heat production from muscle contraction exceeded the rate of heat loss in the hot environment. Dehydration would also have impaired sweating.",
            markScheme: [
              "Danger: enzyme denaturation above ~40°C / active site changes shape (1)",
              "Consequences for metabolism / vital organ function (1)",
              "Cooling mechanism 1: vasodilation (correctly explained) (1)",
              "Cooling mechanism 2: sweating / evaporative cooling (correctly explained) (1)",
              "Third cooling mechanism (hairs lie flat, so less insulating air) / why the mechanisms were overwhelmed: high heat production, hot environment, dehydration reduces sweating (1)",
            ],
            commonError:
              "Students often list symptoms of heatstroke (confusion, collapse) without linking them to the underlying enzyme denaturation. Always connect the physiological failure to the molecular mechanism.",
            difficulty: "challenge",
            hints: [
              "Why does 40.5°C matter specifically? Think about enzymes.",
              "List the cooling mechanisms, then explain why each was insufficient in this scenario.",
              "What resource does sweating require that a dehydrated runner lacks?",
            ],
            strategy:
              "For 'explain the dangers' questions: name the mechanism that fails first (enzyme denaturation), then connect it to the system-level failure (metabolic collapse).",
            guideRef: "Homeostasis: Temperature Control",
          },
          {
            id: "bio-coordination-bq3-08",
            question:
              "Explain how vasoconstriction in skin arterioles reduces heat loss from the body. [3]",
            marks: 3,
            modelAnswer:
              "Vasoconstriction is the narrowing of arterioles just beneath the skin. When arterioles constrict, less blood flows through the capillary network near the surface. Because the blood carries heat from the body core, less warm blood reaches the skin surface. Therefore, less heat is transferred from the blood to the skin and subsequently lost to the environment by radiation and convection. The skin appears pale or white because less blood is near the surface.",
            markScheme: [
              "Vasoconstriction = narrowing of arterioles / reduced diameter (1)",
              "Less blood flows near skin surface (1)",
              "Less heat transferred to environment / less heat radiated or convected (1)",
            ],
            difficulty: "core",
            hints: [
              "Narrow pipe = less flow. Less flow = less warm blood at the surface.",
              "Heat must be at the surface to escape — if blood is deeper, what happens to heat loss?",
              "Why does skin look pale in the cold?",
            ],
            guideRef: "Homeostasis: Temperature Control",
          },
          {
            id: "bio-coordination-bq3-09",
            question:
              "Explain why shivering generates heat. [2]",
            marks: 2,
            modelAnswer:
              "Shivering consists of rapid, involuntary contractions of skeletal muscles. Muscle contraction requires ATP, which is produced by cellular respiration. Respiration is not 100% efficient — much of the energy released from glucose is released as heat rather than being stored in ATP. This heat warms the body.",
            markScheme: [
              "Muscles contract rapidly / shivering = involuntary muscle contraction (1)",
              "Respiration / ATP use generates heat as a by-product / inefficient energy transfer releases heat (1)",
            ],
            difficulty: "core",
            hints: [
              "Why does exercise make you warm? The same mechanism applies to shivering.",
              "Efficiency of respiration: not all energy from glucose goes into ATP — where does the rest go?",
            ],
            guideRef: "Homeostasis: Temperature Control",
          },
          {
            id: "bio-coordination-bq3-10",
            question:
              "A scientist measures the skin temperature and core temperature of a volunteer who moves from a warm room (25°C) into a cold room (5°C). Predict and explain the changes in BOTH temperatures over the next 10 minutes. [4]",
            marks: 4,
            modelAnswer:
              "Skin temperature will drop rapidly at first because the skin is directly exposed to the cold air. Heat loss from the skin increases by conduction and convection to the colder environment. However, vasoconstriction will occur within minutes — arterioles narrow, reducing blood flow to the skin — and this will slow further heat loss, so skin temperature stabilises at a lower level. Core temperature is maintained near 37°C by the thermoregulatory responses: vasoconstriction reduces heat loss, and shivering generates extra heat. Core temperature may drop very slightly at first but negative feedback quickly activates warming responses to return it to 37°C. The body prioritises maintaining core temperature over skin temperature.",
            markScheme: [
              "Skin temperature drops quickly / rapidly at first (1)",
              "Vasoconstriction occurs / blood flow to skin reduced → skin temperature stabilises at lower value (1)",
              "Core temperature initially maintained near 37°C (1)",
              "Warming mechanisms (vasoconstriction + shivering) prevent significant fall in core temperature (1)",
              "Body prioritises core over skin temperature / skin acts as a buffer (credit for this insight)",
            ],
            commonError:
              "Students often predict that core temperature will fall immediately and significantly — this misses the point of thermoregulation. The whole point is that core temperature is defended.",
            difficulty: "challenge",
            hints: [
              "Which temperature is regulated by homeostasis — skin or core?",
              "What happens to blood flow in the skin in the cold?",
              "Predict a TIME COURSE — what happens first, then what stabilises?",
              "The body's priority is keeping the core warm — skin is sacrificed if necessary.",
            ],
            strategy:
              "For 'predict and explain' questions, structure as: immediate change → mechanism → stabilisation. Separate skin and core temperature carefully.",
            guideRef: "Homeostasis: Temperature Control",
          },
        ],
      },

      // ── QA PAPER 4 ── plant tropisms, auxin, nervous vs hormonal, synoptic
      {
        id: "bio-coordination-bankqa-4",
        title: "Question Bank — Structured Paper 4",
        description:
          "Plant tropisms, auxin, nervous vs hormonal control, and synoptic questions.",
        questions: [
          {
            id: "bio-coordination-bq4-01",
            question:
              "Define phototropism and explain, using auxin, why a shoot grows towards light. [4]",
            marks: 4,
            modelAnswer:
              "Phototropism is the growth response of a plant or plant organ towards (positive) or away from (negative) light. Shoots show positive phototropism. When light hits a shoot from one side, auxin (IAA) is redistributed away from the illuminated side and accumulates on the shaded side. Auxin promotes cell elongation. Cells on the shaded side elongate more than cells on the illuminated side. The shaded side becomes longer, causing the shoot tip to curve towards the light source.",
            markScheme: [
              "Definition: directional growth response to light (1)",
              "Auxin redistributed to shaded side / moves away from light (1)",
              "Auxin promotes cell elongation on shaded side (1)",
              "Differential elongation / shaded side longer → shoot bends towards light (1)",
            ],
            difficulty: "warmup",
            guideRef: "Nervous vs Hormonal Control and Plant Tropisms",
          },
          {
            id: "bio-coordination-bq4-02",
            question:
              "Explain the difference between positive and negative tropisms. Give one example of each. [3]",
            marks: 3,
            modelAnswer:
              "A positive tropism is a growth response in which the plant organ grows TOWARDS the stimulus. Example: shoots show positive phototropism (grow towards light). A negative tropism is a growth response in which the plant organ grows AWAY FROM the stimulus. Example: roots show negative phototropism (grow away from light); OR shoots show negative geotropism (grow away from gravity).",
            markScheme: [
              "Positive tropism: growth towards stimulus (1)",
              "Negative tropism: growth away from stimulus (1)",
              "Correct example for each (must match definition) (1)",
            ],
            difficulty: "warmup",
            guideRef: "Nervous vs Hormonal Control and Plant Tropisms",
          },
          {
            id: "bio-coordination-bq4-03",
            question:
              "Explain why the ROOT of a horizontally placed seedling grows downwards (positive geotropism), using the effect of auxin on root cells. [4]",
            marks: 4,
            modelAnswer:
              "When a root is placed horizontally, gravity causes auxin to accumulate on the lower side. In root cells, unlike shoot cells, high concentrations of auxin INHIBIT elongation rather than promoting it. So the lower side of the root (with more auxin) elongates LESS than the upper side (with less auxin). The upper side is therefore longer, and the root curves downward — towards gravity. This is positive geotropism.",
            markScheme: [
              "Gravity causes auxin to accumulate on lower side of root (1)",
              "In roots, high auxin INHIBITS (not promotes) elongation (1)",
              "Lower side elongates less than upper side (1)",
              "Root curves downward / towards gravity (1)",
            ],
            commonError:
              "Students incorrectly state that auxin promotes elongation in roots as it does in shoots — this is the critical distinction. In roots, auxin inhibits elongation at the concentrations found during geotropism.",
            difficulty: "challenge",
            hints: [
              "Where does auxin accumulate due to gravity in a horizontal root?",
              "Key difference from shoots: high auxin in roots = INHIBITS elongation.",
              "Which side grows more, upper or lower? Which direction does the root curve?",
              "Draw a horizontal root, label auxin concentrations, then predict bending direction.",
            ],
            strategy:
              "Always state explicitly: 'In roots, HIGH auxin INHIBITS elongation' — this is the exam-critical fact that distinguishes root from shoot tropism.",
            guideRef: "Nervous vs Hormonal Control and Plant Tropisms",
          },
          {
            id: "bio-coordination-bq4-04",
            question:
              "Describe an experiment to demonstrate that auxin is produced in the shoot tip and is responsible for growth. [5]",
            marks: 5,
            modelAnswer:
              "Experiment: 1. Take several seedlings with intact tips — these grow normally (control). 2. Remove the tips of a second group — growth stops, confirming the tip is needed for growth. 3. Replace the removed tip with an agar block that has been left in contact with the cut tip (so auxin has diffused into the agar). Growth resumes, showing that a chemical (not the tissue) causes growth. Another group gets a plain agar block with no auxin: growth does not resume, so the agar itself is not the cause. 4. Place an auxin-containing agar block off-centre on a decapitated seedling in the dark (so light is not involved). The seedling bends away from the block side — confirming that auxin promotes differential growth. Each step controls for a different variable, building the evidence progressively.",
            markScheme: ["Control: intact seedling grows normally (1)","Removing tip stops growth — tip is required (1)","Replacing tip with auxin-containing agar restores growth — chemical responsible (1)","Plain agar block (no auxin) used as a control — no growth (1)","Off-centre agar block causes bending — auxin causes differential growth (1)","Dark conditions used to exclude light as a variable (1)","Growth measured (length before and after) / several seedlings in each group / other conditions kept the same (1)"],
            commonError:
              "Students describe only one step and call it the full experiment. A valid experiment needs controls and progressive steps that isolate each variable.",
            difficulty: "challenge",
            hints: [
              "Step 1: what is the normal (control) situation?",
              "Step 2: remove the variable you are testing — what happens?",
              "Step 3: replace it — does the effect return?",
              "Step 4: how do you show it is the CHEMICAL and not the tissue?",
            ],
            strategy:
              "For 'describe an experiment' questions: control → variable removed → variable replaced → result. Always mention what you are controlling for.",
            guideRef: "Nervous vs Hormonal Control and Plant Tropisms",
          },
          {
            id: "bio-coordination-bq4-05",
            question:
              "Compare the nervous system and the hormonal system. Include: speed, duration, specificity, and the way signals are transmitted. [6]",
            marks: 6,
            modelAnswer:
              "Speed: Nervous — very fast (up to 120 m/s along myelinated axons; responses in milliseconds). Hormonal — slower (seconds to minutes for effects to appear because hormones travel in blood at ~0.5 m/s and must reach target tissues). Duration: Nervous — short-lived; the effect lasts only as long as the impulse continues. Hormonal — longer-lasting; hormones persist in the blood until broken down by the liver or kidneys. Specificity: Nervous — highly specific; impulses travel along defined neurones to specific effectors. Hormonal — less specific; hormones travel in blood to all tissues, but only target cells with the correct receptor respond. Signal transmission: Nervous — electrical impulse along neurones, with chemical transmission (neurotransmitter) at synapses. Hormonal — chemical signal (hormone) secreted into blood and carried to target tissues.",
            markScheme: [
              "Speed: nervous faster / hormonal slower (with values or comparison) (1)",
              "Duration: nervous short-lived / hormonal longer-lasting (1)",
              "Specificity: nervous is precise; impulses travel along neurones to specific effectors (1)",
              "Transmission: nervous = electrical impulses along neurones (the chemical step at synapses is extra detail) (1)",
              "Transmission: hormonal = chemical in blood / bloodstream transport (1)",
              "Specificity: hormonal is widespread; hormones reach all tissues but only target cells with the right receptor respond (1)",
            ],
            difficulty: "core",
            hints: [
              "Organise your answer by the four criteria given in the question.",
              "Use comparative language: 'nervous is X; hormonal is Y'.",
              "Don't forget to mention that hormonal response requires receptors on target cells.",
              "Check that you have said something about BOTH systems for each of the four criteria.",
            ],
            guideRef: "Nervous vs Hormonal Control and Plant Tropisms",
          },
          {
            id: "bio-coordination-bq4-06",
            question:
              "Explain how auxin is used commercially, giving TWO different applications. [4]",
            marks: 4,
            modelAnswer:
              "1. Rooting powder: synthetic auxin (e.g. IBA — indole-3-butyric acid) is applied to the cut end of plant cuttings. Auxin stimulates root formation (adventitious roots), allowing the cutting to establish itself as a new plant without needing seeds. This is used by horticulturalists to propagate valuable plant varieties quickly. 2. Selective weedkillers (herbicides): synthetic auxins such as 2,4-D are applied to fields at high concentrations. Broad-leaved weeds are much more sensitive to high auxin than narrow-leaved grasses. The weeds grow abnormally fast (cells over-elongate, vascular tissue collapses) and die, while crop grasses are largely unaffected.",
            markScheme: [
              "Application 1: rooting powder / promoting root growth on cuttings (1)",
              "Explanation: auxin stimulates adventitious root formation (1)",
              "Application 2: selective herbicide / weedkiller (1)",
              "Explanation: high auxin kills broad-leaved weeds / different sensitivity in monocots vs dicots (1)",
            ],
            difficulty: "core",
            hints: [
              "Think about where plants are grown and what farmers/gardeners want to do.",
              "High auxin in shoots promotes growth — too much can be damaging.",
              "Different plant types respond differently to the same auxin concentration.",
            ],
            guideRef: "Nervous vs Hormonal Control and Plant Tropisms",
          },
          {
            id: "bio-coordination-bq4-07",
            question:
              "A plant is placed on its side in the dark. After 24 hours, the shoot has grown upward and the root has grown downward. Explain these observations in terms of auxin distribution. [5]",
            marks: 5,
            modelAnswer:
              "When placed horizontally: Gravity causes auxin to settle on the lower side of both the shoot and root. In the SHOOT: High auxin on the lower side promotes MORE cell elongation on the lower side. The lower side becomes longer → shoot curves upward (negative geotropism). In the ROOT: High auxin on the lower side INHIBITS elongation in root cells. The lower side elongates LESS than the upper side → the upper side becomes relatively longer → root curves downward (positive geotropism). Both responses are due to the same gravitational redistribution of auxin, but the OPPOSITE responses of shoot and root cells to the same auxin concentration.",
            markScheme: ["Gravity redistributes auxin to lower side of both organs (1)","Shoot: high auxin on the lower side PROMOTES elongation (1)","Shoot: lower side grows longer, so the shoot curves UP (1)","Root: high auxin on the lower side INHIBITS elongation (1)","Root: upper side grows longer, so the root curves DOWN (1)","Names the responses: shoot negatively geotropic, root positively geotropic (1)"],
            commonError:
              "Students describe the shoot correctly but then incorrectly apply the same logic to the root. The exam-critical distinction is that auxin has opposite effects in root vs shoot cells.",
            difficulty: "challenge",
            hints: [
              "Set up both organs: horizontal, lower and upper side labelled.",
              "Auxin accumulates on the lower side in BOTH — that part is the same.",
              "Now ask: what does high auxin DO in a shoot cell? What does it do in a root cell?",
              "Opposite effects → opposite bending directions.",
            ],
            strategy:
              "Treat the shoot and root separately. For each: (1) state where auxin accumulates, (2) state the effect on that side's elongation, (3) deduce the bending direction.",
            guideRef: "Nervous vs Hormonal Control and Plant Tropisms",
          },
          {
            id: "bio-coordination-bq4-08",
            question:
              "Evaluate whether the hormonal or nervous system is better suited for controlling blood glucose regulation, using evidence from the topic. [4]",
            marks: 4,
            modelAnswer:
              "The hormonal system is better suited for blood glucose regulation. Evidence: Blood glucose regulation requires a sustained, widespread response — insulin must act on liver cells, muscle cells, and fat cells simultaneously across the entire body. Hormones travelling in the blood can reach all these tissues at once. The response also needs to last for several hours after a meal, not just for milliseconds as a nerve impulse would. The nervous system is poorly suited here because: nerve impulses are short-lived and highly localised — a single nerve could not simultaneously stimulate millions of liver cells. Conclusion: For slow, widespread, long-lasting homeostatic responses, hormonal control is more appropriate. For fast, precise, short-lived responses (e.g. reflexes), nervous control is better.",
            markScheme: [
              "States hormonal system is more suitable for blood glucose with justification (1)",
              "Reason 1: widespread / simultaneous response to multiple tissue types needed (1)",
              "Reason 2: long-lasting response required — hormones persist in blood (1)",
              "Reason 3: nervous system too fast and localised / impulses are short-lived (1)",
              "Balanced conclusion comparing both systems (quality mark) (1)",
            ],
            difficulty: "challenge",
            hints: [
              "What tissues does insulin need to reach? Can a nerve reach all of them simultaneously?",
              "How long does blood glucose regulation take — milliseconds or hours?",
              "Structure your answer: why hormonal is suited, then why nervous is not suited.",
            ],
            strategy:
              "For 'evaluate' questions: argue FOR and AGAINST both options, then reach a supported conclusion. Don't just pick one and ignore the other.",
            guideRef: "Nervous vs Hormonal Control and Plant Tropisms",
          },
          {
            id: "bio-coordination-bq4-09",
            question:
              "A student claims: 'Plant tropisms and animal reflexes are both automatic responses to stimuli, so they must use the same mechanism.' Assess this claim, identifying similarities and differences. [5]",
            marks: 5,
            modelAnswer:
              "Similarities: Both are automatic responses to an external stimulus; both are adaptive (they improve the organism's chances of survival); both result in a directional response — a reflex moves a limb away from harm, tropism directs growth towards or away from a stimulus. Differences: Animal reflexes use the nervous system — electrical impulses along neurones and chemical transmission at synapses, producing a response in milliseconds. Plant tropisms use auxin — a hormone-like chemical that redistributes across the organ, promoting differential cell elongation, producing a response over hours to days. Plants have no nervous system, no neurones, no synapses. The mechanisms are fundamentally different even though the outcome (adaptive response to stimulus) is similar. Conclusion: The claim is partially correct in that both are adaptive automatic responses, but incorrect that they use the same mechanism.",
            markScheme: [
              "Similarity: both automatic / both response to stimulus / both adaptive (1)",
              "Difference: reflex uses nerve impulses / electrical signal (1)",
              "Difference: tropism uses chemical signal (auxin) / cell elongation over hours (1)",
              "Plants have no nervous system / neurones / synapses (1)",
              "Balanced conclusion: claim is partially correct — outcome similar, mechanism different (1)",
            ],
            difficulty: "challenge",
            hints: [
              "Identify what the two have in common before listing differences.",
              "What mechanism does a reflex use? What mechanism does a tropism use?",
              "Time scale: reflex takes milliseconds; tropism takes hours or days.",
              "Conclude whether the student is right, wrong, or partially right — justify it.",
            ],
            strategy:
              "For 'assess a claim': identify what is correct in the claim, what is incorrect, and reach an overall verdict with evidence.",
            guideRef: "Nervous vs Hormonal Control and Plant Tropisms",
          },
          {
            id: "bio-coordination-bq4-10",
            question:
              "A researcher investigates the effect of auxin concentration on the growth of shoot and root tissue. Her results show that low auxin concentrations promote growth in both tissues, but above a certain concentration, root growth is inhibited while shoot growth continues to be promoted. Explain these results in terms of receptor sensitivity and use them to explain geotropism in a horizontal seedling. [6]",
            marks: 6,
            modelAnswer:
              "The results show that roots are more sensitive to auxin than shoots — roots are inhibited at concentrations that still promote shoot growth. This is because root cells have receptors that respond to auxin differently from shoot cells; at concentrations optimal for shoot elongation, the root cell response becomes inhibitory (possibly because the receptor pathway triggers a different cellular response at high occupancy). Application to geotropism: When a seedling is placed horizontally, gravity redistributes auxin to the lower side of both organs. The lower side of the SHOOT has high auxin → promotes elongation → lower side longer → shoot curves upward (negative geotropism). The lower side of the ROOT also has high auxin → but this INHIBITS root elongation → lower side shorter → root curves downward (positive geotropism). The same auxin gradient produces opposite bending responses because of the different sensitivities of the two tissues. This explains the observation that shoots and roots respond oppositely to gravity.",
            markScheme: [
              "Roots more sensitive to auxin / inhibited at lower concentrations than shoots (1)",
              "Different receptor sensitivity or different cellular response in root vs shoot (1)",
              "Geotropism: gravity redistributes auxin to lower side in both organs (1)",
              "Shoot: high auxin lower side → promotes elongation → curves upward (1)",
              "Root: high auxin lower side → INHIBITS elongation → curves downward (1)",
              "Conclusion: same auxin distribution, opposite bending because different sensitivity (1)",
            ],
            commonError:
              "Students describe the results but fail to apply them to geotropism. The question requires BOTH interpretation and application — don't stop at describing the results.",
            difficulty: "challenge",
            hints: [
              "First, state what the results tell you about relative sensitivity of roots vs shoots.",
              "Then apply this to geotropism: auxin accumulates on the lower side due to gravity.",
              "For the shoot: high auxin = promoted. For the root: same concentration = inhibited.",
              "Conclude by explaining why the two organs bend in OPPOSITE directions.",
            ],
            strategy:
              "Interpret the results → explain the biology → apply it to the horizontal seedling. Each step must be explicit — examiners cannot give marks for steps you assume.",
            guideRef: "Nervous vs Hormonal Control and Plant Tropisms",
          },
        ],
      },
    ],
  },
};
