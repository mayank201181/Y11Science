import type { MCQ, Paper } from "../../types";
import type { ExtraMcqBundle } from "./merge";

const p1Extra: MCQ[] = [
  {
    id: "bio-disease-immunity-bm1-11",
    question:
      "Which pathogen group consists of single-celled prokaryotes that may release toxins or directly damage host cells?",
    options: [
      "Bacteria, such as Salmonella and Mycobacterium tuberculosis",
      "Viruses, such as influenza virus and HIV",
      "Fungi, such as the organism causing athlete's foot",
      "Protoctists, such as Plasmodium that causes malaria",
    ],
    answerIndex: 0,
    explanation:
      "Bacteria are single-celled prokaryotic organisms (lacking a membrane-bound nucleus) that cause disease by releasing toxins or damaging host cells, as seen in Salmonella and Mycobacterium tuberculosis. A common mistake is selecting protoctists or fungi because they are cellular, but both are eukaryotes rather than prokaryotes, while viruses are non-cellular.",
    difficulty: "warmup",
    hints: [
      "Recall which microbial group lacks a true membrane-bound nucleus.",
      "Match the term 'prokaryote' to the four pathogen groups.",
      "Salmonella and tuberculosis are classic examples of this group.",
    ],
    strategy: "Link prokaryotic cell structure to bacterial pathogens.",
    guideRef: "Pathogens and Transmissible Disease",
  },
  {
    id: "bio-disease-immunity-bm1-12",
    question:
      "A student touches a contaminated door handle in a busy corridor and then rubs their eyes, later developing an infection. What term describes a contaminated surface or object that transfers pathogens indirectly?",
    options: [
      "A biological vector carrying live parasites",
      "A respiratory droplet released by sneezing",
      "An active antigen displayed on lymphocytes",
      "A fomite transferring pathogens to a new host",
    ],
    answerIndex: 3,
    explanation:
      "Fomites are inanimate contaminated surfaces or objects, such as door handles or towels, that transfer pathogens indirectly when a new host touches them. Students often confuse fomites with vectors, but a vector (such as an Anopheles mosquito) is a living organism rather than a non-living object.",
    difficulty: "warmup",
    hints: [
      "Focus on the fact that a door handle is a non-living object.",
      "A vector must be a living organism, so rule that term out.",
      "Indirect transmission includes contaminated food/water, vectors, and contaminated surfaces.",
    ],
    strategy: "Distinguish living vectors from non-living contaminated surfaces.",
    guideRef: "Pathogens and Transmissible Disease",
  },
  {
    id: "bio-disease-immunity-bm1-13",
    question:
      "Both HIV and the bacterium causing gonorrhoea can pass from one person to another in bodily fluids during sexual contact. How is this route of spread classified?",
    options: [
      "Indirect transmission via contaminated food and water",
      "Indirect transmission via a blood-feeding insect vector",
      "Direct transmission through transfer of bodily fluids",
      "Indirect transmission via fomites on shared surfaces",
    ],
    answerIndex: 2,
    explanation:
      "Sexual contact transfers pathogens directly in bodily fluids from one host to another without an intermediate surface, water source, or vector, so it is classified as direct transmission. A common trap is calling any fluid transfer indirect, whereas indirect transmission requires an intermediate carrier such as food, water, fomites, or a vector.",
    difficulty: "core",
    hints: [
      "Ask whether an intermediate object or organism carries the pathogen between hosts.",
      "Direct transmission includes skin contact, respiratory droplets, and sexual contact.",
    ],
    strategy: "Check whether hosts pass the pathogen directly or via an intermediary.",
    guideRef: "Pathogens and Transmissible Disease",
  },
  {
    id: "bio-disease-immunity-bm1-14",
    question:
      "An Anopheles mosquito feeds on a person infected with malaria and later bites an uninfected person. What does the mosquito inject into the new host to transmit malaria?",
    options: [
      "Viral particles that hijack host liver ribosomes immediately",
      "Plasmodium sporozoites, which are single-celled protoctists",
      "Bacterial toxins that dissolve red blood cell membranes",
      "Fungal spores that germinate across the broken skin surface",
    ],
    answerIndex: 1,
    explanation:
      "Malaria is caused by the single-celled eukaryotic protoctist Plasmodium; after taking a blood meal from an infected person, the Anopheles mosquito injects Plasmodium sporozoites with its saliva into the next host. Students frequently misclassify Plasmodium as a bacterium or virus because it is microscopic.",
    difficulty: "core",
    hints: [
      "Recall the genus name and pathogen group responsible for malaria.",
      "Malaria is not caused by a bacterium, virus, or fungus.",
      "The infectious stage injected by the mosquito is the sporozoite.",
    ],
    strategy: "Pair the disease with both the exact pathogen name and its group.",
    guideRef: "Pathogens and Transmissible Disease",
  },
  {
    id: "bio-disease-immunity-bm1-15",
    question:
      "Both fungi and protoctists include species that cause human disease. Which structural feature is shared by fungi and protoctists, but is absent from bacterial pathogens?",
    options: [
      "A non-cellular protein coat surrounding genetic material",
      "Complete inability to replicate outside a host body cell",
      "Small prokaryotic cells without membrane-bound nuclei",
      "Eukaryotic cells containing a membrane-bound nucleus",
    ],
    answerIndex: 3,
    explanation:
      "Fungi and protoctists are both eukaryotic pathogen groups, meaning their cells contain a membrane-bound nucleus, whereas bacteria are prokaryotes and viruses are non-cellular. A frequent misconception is grouping single-celled protoctists with bacteria as prokaryotes simply because both are unicellular.",
    difficulty: "core",
    hints: [
      "Compare the cell organisation of bacteria, fungi, and protoctists.",
      "Being single-celled does not automatically mean being prokaryotic.",
      "Both fungi and protoctists belong to the eukaryotes.",
    ],
    strategy: "Classify each of the four pathogen groups as prokaryotic, eukaryotic, or non-cellular.",
    guideRef: "Pathogens and Transmissible Disease",
  },
  {
    id: "bio-disease-immunity-bm1-16",
    question:
      "Several diners develop severe food poisoning after eating undercooked poultry contaminated with Salmonella. Which statement accurately classifies both the pathogen and its transmission route?",
    options: [
      "A bacterium transmitted indirectly through contaminated food",
      "A virus transmitted directly through respiratory droplets",
      "A protoctist transmitted indirectly by an insect vector",
      "A fungus transmitted directly through unbroken skin contact",
    ],
    answerIndex: 0,
    explanation:
      "Salmonella is a bacterial pathogen commonly present in undercooked poultry, and ingesting pathogens through food or drinking water is a classic example of indirect transmission. Students sometimes mislabel foodborne spread as direct transmission because the person eats the food directly, forgetting that food acts as an indirect vehicle between hosts.",
    difficulty: "core",
    hints: [
      "Identify which pathogen group Salmonella belongs to.",
      "Check whether contaminated food and water are grouped under direct or indirect transmission.",
    ],
    strategy: "Verify both halves of the classification: pathogen type and transmission category.",
    guideRef: "Pathogens and Transmissible Disease",
  },
  {
    id: "bio-disease-immunity-bm1-17",
    question:
      "Unlike bacteria, which can divide independently in host tissues and release toxins, how do viruses such as influenza virus and HIV harm the host?",
    options: [
      "They divide by binary fission in plasma and consume red blood cells",
      "They grow branching eukaryotic filaments through the skin epidermis",
      "They hijack host-cell machinery to replicate, often destroying the host cell",
      "They secrete hydrochloric acid that dissolves surrounding blood vessels",
    ],
    answerIndex: 2,
    explanation:
      "Viruses are non-cellular and have no metabolic machinery of their own; they enter host cells, hijack the host cell's machinery to make new viral copies, and often destroy the host cell in the process. A common trap is assuming viruses divide independently like bacteria in blood plasma.",
    difficulty: "core",
    hints: [
      "Viruses lack ribosomes and independent metabolism.",
      "Think about what happens to a host cell once it is forced to assemble many new viruses.",
    ],
    strategy: "Connect viral non-cellular structure to intracellular replication and host-cell damage.",
    guideRef: "Pathogens and Transmissible Disease",
  },
  {
    id: "bio-disease-immunity-bm1-18",
    question:
      "Most human fungal infections, such as athlete's foot, remain superficial on the skin. In which group of patients are fungi most likely to cause serious systemic infections inside the body?",
    options: [
      "Healthy adults who have recently completed a course of penicillin",
      "Immunocompromised patients whose immune defences are severely weakened",
      "Travellers bitten repeatedly by mosquitoes carrying fungal spores",
      "Infants who have recently received maternal antibodies in breast milk",
    ],
    answerIndex: 1,
    explanation:
      "While most human fungal diseases are superficial, fungi can cause serious systemic infections in immunocompromised patients whose immune system cannot keep the fungus in check. Students sometimes pick penicillin-treated healthy adults, confusing fungal resistance to antibacterial drugs with the breakdown of host immunity that allows deep systemic invasion.",
    difficulty: "challenge",
    hints: [
      "What normally prevents superficial fungi from spreading deeply through internal organs?",
      "Think about patients whose white blood cells cannot mount a full immune response.",
    ],
    strategy: "Link systemic opportunistic fungal infection to compromised host immunity.",
    guideRef: "Pathogens and Transmissible Disease",
  },
  {
    id: "bio-disease-immunity-bm1-19",
    question:
      "A hospital ward records four patients with different conditions: tuberculosis, ringworm, haemophilia (an inherited clotting disorder), and scurvy (caused by vitamin C deficiency). How many of these four conditions are transmissible diseases?",
    options: [
      "Two — tuberculosis and ringworm, which are caused by pathogens",
      "One — tuberculosis only, because skin fungi cannot pass between hosts",
      "Three — tuberculosis, ringworm, and haemophilia, which passes to offspring",
      "Four — all four conditions affect populations across generations",
    ],
    answerIndex: 0,
    explanation:
      "Only tuberculosis (caused by the bacterium Mycobacterium tuberculosis, spread via droplets) and ringworm (caused by a fungus, spread by direct skin contact) are transmissible diseases passed from host to host. A classic exam trap is counting an inherited genetic condition like haemophilia as transmissible because it passes from parent to child through alleles rather than via a pathogen.",
    difficulty: "challenge",
    hints: [
      "Check which conditions are caused by a pathogen that spreads from host to host.",
      "Inherited allele disorders and vitamin deficiencies are non-transmissible.",
      "Remember that ringworm is a contagious fungal skin infection.",
    ],
    strategy: "Test every listed condition against the definition: caused by a pathogen spreading between hosts.",
    guideRef: "Pathogens and Transmissible Disease",
  },
  {
    id: "bio-disease-immunity-bm1-20",
    question:
      "A student writes: 'The Anopheles mosquito is the pathogen that causes malaria, and the mosquito always dies from malaria soon after biting a human.' Which correction fixes BOTH errors in the statement?",
    options: [
      "The mosquito is a bacterium causing malaria, and it survives by producing antibodies",
      "Plasmodium is the vector of malaria, and the mosquito is killed only by antibiotics",
      "The mosquito carries a viral pathogen, and only female mosquitoes suffer severe fever",
      "The mosquito is the vector carrying the protoctist Plasmodium without necessarily being harmed",
    ],
    answerIndex: 3,
    explanation:
      "The Anopheles mosquito is the vector — not the pathogen — and vectors carry pathogens (here the protoctist Plasmodium) between hosts without necessarily being harmed themselves. Students frequently swap the words 'vector' and 'pathogen' in malaria questions or assume the vector suffers the same disease as the human host.",
    difficulty: "challenge",
    hints: [
      "Identify the two separate roles: the organism causing disease versus the organism transporting it.",
      "Does a vector normally die from carrying the pathogen?",
      "Check that Plasmodium is named as a protoctist, not a virus or bacterium.",
    ],
    strategy: "Separate pathogen identity from vector role before evaluating each option.",
    guideRef: "Pathogens and Transmissible Disease",
  },
];

const p2Extra: MCQ[] = [
  {
    id: "bio-disease-immunity-bm2-11",
    question:
      "Besides forming a tough keratinised epidermis, how do sebaceous glands in the skin contribute to non-specific defence against pathogens?",
    options: [
      "They release soluble fibrinogen directly onto the skin surface",
      "They secrete antigen-specific antibodies against common bacteria",
      "They secrete slightly acidic sebum that inhibits microbial growth",
      "They sweep trapped microbes upward using beating surface cilia",
    ],
    answerIndex: 2,
    explanation:
      "Sebaceous glands secrete slightly acidic sebum onto the skin surface, creating chemical conditions that inhibit microbial growth alongside the physical barrier of the intact keratinised epidermis. A common misconception is assuming the skin provides only a passive mechanical barrier or that skin glands secrete antibodies.",
    difficulty: "warmup",
    hints: [
      "Think about the oily secretion produced by sebaceous glands.",
      "Is this secretion slightly acidic or strongly alkaline?",
      "Remember that all skin defences are non-specific, not antibody-based.",
    ],
    strategy: "Distinguish skin chemical secretions (sebum) from antibodies and clotting proteins.",
    guideRef: "The Body's Non-Specific Defences",
  },
  {
    id: "bio-disease-immunity-bm2-12",
    question:
      "Which non-specific barrier acts at the entrance of the respiratory system to filter larger inhaled particles before air reaches the trachea?",
    options: [
      "Nose hairs working together with nasal mucus and cilia",
      "Hydrochloric acid secreted by the lining of the nasal cavity",
      "Insoluble fibrin threads stretching across the nostrils",
      "Lysozyme-producing platelets circulating inside nasal airways",
    ],
    answerIndex: 0,
    explanation:
      "Nose hairs together with nasal cilia and mucus filter larger inhaled particles and pathogens right at the entry to the respiratory tract. Students occasionally confuse stomach hydrochloric acid or blood clotting proteins with respiratory-tract defences.",
    difficulty: "warmup",
    hints: [
      "Think about physical structures located inside the nostrils.",
      "Larger airborne dust particles are trapped before air even reaches the trachea.",
    ],
    strategy: "Match each anatomical site of entry to its specific first-line barrier.",
    guideRef: "The Body's Non-Specific Defences",
  },
  {
    id: "bio-disease-immunity-bm2-13",
    question:
      "In the mucociliary escalator, cilia beat rhythmically to move mucus containing trapped pathogens up to the throat. What happens to most of these pathogens next?",
    options: [
      "They are destroyed immediately by red blood cells lining the throat",
      "They are neutralised by fibrinogen secreted from salivary glands",
      "They are forced back down into the alveoli to trigger phagocytosis",
      "They are swallowed into the stomach where hydrochloric acid kills them",
    ],
    answerIndex: 3,
    explanation:
      "Mucus moved upward to the throat by the mucociliary escalator is swallowed, carrying trapped pathogens into the stomach where strong hydrochloric acid (pH 1–2) denatures their proteins and kills most of them. A common trap is thinking mucus is only coughed out or destroyed by red blood cells, which carry oxygen rather than digesting microbes.",
    difficulty: "core",
    hints: [
      "Once mucus reaches the back of the throat, where does it normally go?",
      "Link the respiratory barrier to a chemical barrier in the digestive tract.",
    ],
    strategy: "Trace the full pathway of trapped microbes from airways to throat to stomach.",
    guideRef: "The Body's Non-Specific Defences",
  },
  {
    id: "bio-disease-immunity-bm2-14",
    question:
      "A patient takes strong medication that reduces stomach acid secretion, raising stomach pH from 1–2 to about 6. Why does this increase the risk of intestinal infections?",
    options: [
      "Raising pH to 6 stops cilia in the trachea from sweeping mucus upward",
      "Stomach acid at pH 1–2 normally denatures pathogen proteins, so more survive",
      "Stomach acid normally produces memory B-cells that protect the intestine",
      "Higher stomach pH prevents platelets from converting fibrinogen into fibrin",
    ],
    answerIndex: 1,
    explanation:
      "Hydrochloric acid maintains a stomach pH of 1–2, which denatures the proteins and enzymes of most swallowed pathogens; raising the pH to around 6 allows far more ingested microbes to survive and reach the intestines. Students sometimes think stomach acid kills pathogens by triggering antibody or memory-cell production, rather than through non-specific protein denaturation.",
    difficulty: "core",
    hints: [
      "Recall the normal pH of stomach hydrochloric acid and how it damages microbes.",
      "What happens to enzymes and structural proteins at pH 1–2 versus pH 6?",
    ],
    strategy: "Connect pH change directly to protein denaturation in swallowed pathogens.",
    guideRef: "The Body's Non-Specific Defences",
  },
  {
    id: "bio-disease-immunity-bm2-15",
    question:
      "When a small blood vessel in the skin is torn, platelets quickly arrive at the damaged wall. What is the direct role of platelets in initiating blood clotting?",
    options: [
      "They wrap around bacteria to digest them inside internal phagosomes",
      "They secrete lysozyme to dissolve viral coats at the skin surface",
      "They divide rapidly into plasma cells that release clotting antibodies",
      "They aggregate at the wound and release clotting factors to start the cascade",
    ],
    answerIndex: 3,
    explanation:
      "At a damaged vessel, platelets aggregate and, along with damaged tissue, release clotting factors that trigger the cascade converting soluble fibrinogen into insoluble fibrin. A frequent misconception is confusing platelets with white blood cells (phagocytes or lymphocytes) that engulf pathogens or produce antibodies.",
    difficulty: "core",
    hints: [
      "Platelets are cell fragments involved in clotting, not white blood cells.",
      "What chemical signal starts the conversion of fibrinogen to fibrin?",
    ],
    strategy: "Assign exact roles to platelets, fibrinogen, fibrin, and red blood cells.",
    guideRef: "The Body's Non-Specific Defences",
  },
  {
    id: "bio-disease-immunity-bm2-16",
    question:
      "Which sequence accurately shows the simplified steps of blood clotting from vessel damage to a sealed wound?",
    options: [
      "Fibrin forms a mesh -> platelets arrive -> fibrinogen dissolves -> scab forms",
      "Platelets release clotting factors -> fibrinogen becomes fibrin -> mesh traps cells -> scab forms",
      "Red blood cells release clotting factors -> scab dries -> fibrin converts to fibrinogen",
      "Clotting factors digest skin -> platelets form fibrin directly -> antibodies seal the cut",
    ],
    answerIndex: 1,
    explanation:
      "Clotting begins when platelets and damaged tissue release clotting factors, which convert soluble fibrinogen into insoluble fibrin threads; this mesh traps red blood cells to form a clot that dries into a protective scab. A classic mistake is reversing fibrinogen and fibrin, forgetting that fibrinogen is the soluble precursor and fibrin is the insoluble mesh.",
    difficulty: "core",
    hints: [
      "Identify which molecule is the soluble starting protein and which forms the insoluble threads.",
      "The scab is the dried clot, so it must come at the end of the sequence.",
    ],
    strategy: "Check both the start (clotting factors) and direction (fibrinogen -> fibrin -> scab).",
    guideRef: "The Body's Non-Specific Defences",
  },
  {
    id: "bio-disease-immunity-bm2-17",
    question:
      "Non-specific defences include both mechanical/physical barriers and chemical barriers. Which pair consists ONLY of chemical barriers?",
    options: [
      "Stomach hydrochloric acid and lysozyme in tears and saliva",
      "Keratinised epidermis of the skin and filtering nose hairs",
      "Ciliated tracheal epithelium and insoluble fibrin clot mesh",
      "Sticky respiratory mucus and intact skin epidermis",
    ],
    answerIndex: 0,
    explanation:
      "Hydrochloric acid in the stomach (denaturing pathogen proteins at pH 1–2) and lysozyme in tears, saliva, and nasal secretions (breaking down bacterial cell walls) are both chemical barriers. Skin, nose hairs, cilia, mucus, and fibrin clots act primarily as physical or mechanical barriers preventing entry.",
    difficulty: "core",
    hints: [
      "Chemical barriers destroy or inhibit pathogens via acid or enzymes.",
      "Eliminate any option containing physical structures like skin, hairs, cilia, or fibrin.",
    ],
    strategy: "Classify each named defence as physical/mechanical versus chemical.",
    guideRef: "The Body's Non-Specific Defences",
  },
  {
    id: "bio-disease-immunity-bm2-18",
    question:
      "Lysozyme in tears, saliva, and nasal secretions destroys many bacteria, yet it cannot destroy viruses such as influenza. Why is lysozyme ineffective against viruses?",
    options: [
      "Viruses secrete alkaline sebum that immediately denatures lysozyme",
      "Viruses are too large for lysozyme enzyme active sites to reach",
      "Viruses are non-cellular and lack the bacterial cell walls that lysozyme digests",
      "Viruses survive only in stomach acid and never enter the eyes or nose",
    ],
    answerIndex: 2,
    explanation:
      "Lysozyme is an enzyme that specifically breaks down bacterial cell walls; because viruses are non-cellular and have no cell wall, lysozyme has no substrate to digest on a virus. Students often wrongly assume enzymes like lysozyme kill all microbes indiscriminately or blame viral size rather than the absence of a cell wall.",
    difficulty: "challenge",
    hints: [
      "Recall the exact target structure broken down by lysozyme.",
      "Check whether viruses possess that structure.",
      "Notice the parallel with why penicillin does not affect viruses.",
    ],
    strategy: "Match enzyme substrate specificity to pathogen cell structure.",
    guideRef: "The Body's Non-Specific Defences",
  },
  {
    id: "bio-disease-immunity-bm2-19",
    question:
      "Fibrinogen is always dissolved in blood plasma, yet blood does not clot inside healthy, undamaged blood vessels. Why is clot formation localised to a wound site?",
    options: [
      "Fibrinogen is kept outside blood vessels until red blood cells import it",
      "Phagocytes constantly digest all fibrin meshes formed inside healthy arteries",
      "Stomach hydrochloric acid circulates in blood plasma to prevent fibrin forming",
      "Clotting factors converting fibrinogen to fibrin are released only at damaged tissue and platelets",
    ],
    answerIndex: 3,
    explanation:
      "Although soluble fibrinogen is always present in plasma for a rapid response, the clotting factors that convert fibrinogen into insoluble fibrin are released only where tissue is damaged and platelets aggregate, preventing dangerous clots throughout the bloodstream. A common misconception is thinking fibrinogen itself is produced only after a cut occurs.",
    difficulty: "challenge",
    hints: [
      "Fibrinogen is already in plasma, so something else must act as the local trigger.",
      "Ask what triggers fibrinogen to convert into insoluble fibrin.",
    ],
    strategy: "Explain localisation by identifying the signal released only at injury sites.",
    guideRef: "The Body's Non-Specific Defences",
  },
  {
    id: "bio-disease-immunity-bm2-20",
    question:
      "Haemophilia is an inherited condition in which a single clotting factor is missing from the blood. Why does lacking just one protein cause dangerous bleeding even from minor injuries?",
    options: [
      "Without that factor, skin cells stop producing keratin to cover the epidermis",
      "Clotting works as an amplifying cascade, so missing one link prevents fibrin formation",
      "Red blood cells lose haemoglobin and cannot carry oxygen to heal the wound",
      "Missing one clotting factor destroys all phagocytes and lymphocytes in blood",
    ],
    answerIndex: 1,
    explanation:
      "Blood clotting operates as a cascade in which each clotting factor activates the next to amplify the signal; if one factor is absent, the chain breaks before fibrinogen can be converted to fibrin, so stable clots fail to form. Students sometimes think other factors simply substitute for the missing one or confuse clotting factors with skin keratin.",
    difficulty: "challenge",
    hints: [
      "Think of a chain of dominoes where each step activates the next.",
      "What happens to fibrinogen-to-fibrin conversion if one step in the cascade is broken?",
    ],
    strategy: "Apply the concept of an enzymatic cascade to predict the effect of one missing component.",
    guideRef: "The Body's Non-Specific Defences",
  },
];

const p3Extra: MCQ[] = [
  {
    id: "bio-disease-immunity-bm3-11",
    question:
      "During phagocytosis, a macrophage wraps its cell membrane around a bacterium to enclose it inside an internal vacuole. What is this vacuole called?",
    options: [
      "A lysosome",
      "A plasmid",
      "A paratope",
      "A phagosome",
    ],
    answerIndex: 3,
    explanation:
      "When a phagocyte engulfs a pathogen by wrapping its cell membrane around it, the resulting vacuole is called a phagosome; lysosomes then fuse with the phagosome to digest the pathogen. A frequent mix-up is calling this newly formed vacuole a lysosome, whereas lysosomes are the enzyme-filled organelles that fuse with it afterwards.",
    difficulty: "warmup",
    hints: [
      "Its name starts with the same root as 'phagocyte' and 'phagocytosis'.",
      "Lysosomes fuse WITH this vacuole after it has formed.",
    ],
    strategy: "Separate the engulfing vacuole (phagosome) from the enzyme-delivering organelle (lysosome).",
    guideRef: "The Immune Response: Phagocytosis and Lymphocytes",
  },
  {
    id: "bio-disease-immunity-bm3-12",
    question:
      "Once a neutrophil has enclosed a bacterium inside a phagosome, which organelle fuses with the phagosome to destroy the pathogen?",
    options: [
      "A lysosome, which releases digestive enzymes onto the pathogen",
      "A ribosome, which synthesises a protein coat around the bacterium",
      "A mitochondrion, which releases hydrochloric acid into the vacuole",
      "A nucleus, which wraps chromosomes around the trapped microbe",
    ],
    answerIndex: 0,
    explanation:
      "Lysosomes fuse with the phagosome and release digestive enzymes that break down and destroy the engulfed pathogen. Students often confuse ribosomes (protein synthesis) or mitochondria (respiration) with lysosomes, or mistakenly believe phagocytes use stomach acid.",
    difficulty: "warmup",
    hints: [
      "Which organelle acts as the cell's sac of digestive enzymes?",
      "Remember the prefix 'lyso-' means splitting or breaking down.",
    ],
    strategy: "Match the intracellular digestion step of phagocytosis to the correct organelle.",
    guideRef: "The Immune Response: Phagocytosis and Lymphocytes",
  },
  {
    id: "bio-disease-immunity-bm3-13",
    question:
      "A macrophage engulfs Salmonella bacteria, fungal spores, and harmless inhaled dust particles in the same way. What characteristic of phagocytosis does this demonstrate?",
    options: [
      "Phagocytosis operates only after vaccination creates memory cells",
      "Phagocytes produce a unique complementary antibody for every particle",
      "Phagocytosis is non-specific and engulfs any foreign particle it detects",
      "Macrophages can digest dust particles but cannot destroy living bacteria",
    ],
    answerIndex: 2,
    explanation:
      "Phagocytosis is a non-specific defence: phagocytes such as macrophages and neutrophils detect and engulf any foreign particle without needing to match a unique antigen shape first. A common exam trap is labelling all white blood cell actions as 'specific' just because phagocytes are taught in the immune-response section.",
    difficulty: "core",
    hints: [
      "Does the macrophage require a unique lock-and-key fit for each different particle?",
      "Contrast the specificity of phagocytes with that of lymphocytes.",
    ],
    strategy: "Remember that phagocytes are non-specific white blood cells, whereas lymphocytes are specific.",
    guideRef: "The Immune Response: Phagocytosis and Lymphocytes",
  },
  {
    id: "bio-disease-immunity-bm3-14",
    question:
      "When a B-lymphocyte binds an antigen complementary to its receptor, it divides rapidly by clonal expansion into many specialised cells that secrete large quantities of antibodies. What are these antibody-secreting cells called?",
    options: [
      "Cytotoxic T-cells",
      "Plasma cells",
      "Neutrophil phagocytes",
      "Platelet fragments",
    ],
    answerIndex: 1,
    explanation:
      "An activated B-cell divides rapidly (clonal expansion) into numerous plasma cells that secrete huge amounts of antibodies complementary to the triggering antigen, while some B-cells become long-lived memory cells. Students commonly confuse plasma cells with blood plasma (the liquid part of blood) or with phagocytes.",
    difficulty: "core",
    hints: [
      "These cells are derived directly from activated B-lymphocytes.",
      "Do not confuse their name with the liquid portion of blood.",
      "They act as rapid antibody factories during an immune response.",
    ],
    strategy: "Trace the B-cell lineage: B-cell -> clonal expansion -> plasma cells + memory cells.",
    guideRef: "The Immune Response: Phagocytosis and Lymphocytes",
  },
  {
    id: "bio-disease-immunity-bm3-15",
    question:
      "What is the specific name of the region on an antibody molecule whose three-dimensional shape is complementary to an antigen?",
    options: [
      "The binding site (paratope)",
      "The phagosome vacuole",
      "The keratinised barrier",
      "The fibrin mesh fibre",
    ],
    answerIndex: 0,
    explanation:
      "Antibodies are Y-shaped proteins with a specific binding site (paratope) whose three-dimensional shape is complementary to a specific antigen, allowing non-covalent forces to hold the complex together. A frequent error is calling the antibody's binding pocket an 'antigen' instead of distinguishing the antigen on the pathogen from the binding site on the antibody.",
    difficulty: "core",
    hints: [
      "Antibodies bind antigens at a precisely shaped region on the tips of the Y-shaped protein.",
      "Compare this region to the active site of an enzyme.",
    ],
    strategy: "Keep key molecular terms distinct: antigen (on pathogen) vs binding site/paratope (on antibody).",
    guideRef: "The Immune Response: Phagocytosis and Lymphocytes",
  },
  {
    id: "bio-disease-immunity-bm3-16",
    question:
      "In addition to agglutinating (clumping) pathogens together, which other two actions do antibodies perform after binding to their target antigens?",
    options: [
      "Digesting bacterial cell walls with acid and forming dried skin scabs",
      "Sweeping mucus up the trachea and releasing clotting factors at cuts",
      "Neutralising pathogen toxins and marking pathogens for phagocytosis (opsonisation)",
      "Engulfing whole infected body cells and transferring resistance plasmids",
    ],
    answerIndex: 2,
    explanation:
      "Besides agglutinating pathogens, antibodies neutralise harmful toxins secreted by bacteria and coat/flag pathogens for easier engulfment by phagocytes — a process called opsonisation. Students often wrongly credit antibodies with directly engulfing pathogens themselves, which is actually carried out by phagocytes.",
    difficulty: "core",
    hints: [
      "Antibodies are proteins, not whole cells, so they cannot engulf pathogens.",
      "Think about how antibodies handle soluble bacterial poisons and how they assist phagocytes.",
    ],
    strategy: "Recall all three antibody actions: agglutination, toxin neutralisation, and opsonisation.",
    guideRef: "The Immune Response: Phagocytosis and Lymphocytes",
  },
  {
    id: "bio-disease-immunity-bm3-17",
    question:
      "How do the functions of cytotoxic T-cells and helper T-cells differ during a specific immune response?",
    options: [
      "Cytotoxic T-cells produce fibrin clots, whereas helper T-cells secrete stomach acid",
      "Cytotoxic T-cells secrete antibodies, whereas helper T-cells engulf pathogens directly",
      "Cytotoxic T-cells form memory B-cells, whereas helper T-cells digest bacterial cell walls",
      "Cytotoxic T-cells destroy infected body cells, whereas helper T-cells help coordinate the immune response",
    ],
    answerIndex: 3,
    explanation:
      "Cytotoxic T-lymphocytes directly destroy infected host body cells (for example cells harbouring viruses), while helper T-lymphocytes coordinate and activate other parts of the immune response. A common misconception is thinking T-cells secrete antibodies, when antibody secretion is carried out by B-lymphocytes (plasma cells).",
    difficulty: "core",
    hints: [
      "Notice the root 'cyto-toxic' — meaning cell-killing.",
      "Antibodies are made by B-cells, not T-cells.",
      "Helper T-cells act like conductors coordinating the broader response.",
    ],
    strategy: "Separate B-cells (antibodies), cytotoxic T-cells (kill infected cells), and helper T-cells (coordinate).",
    guideRef: "The Immune Response: Phagocytosis and Lymphocytes",
  },
  {
    id: "bio-disease-immunity-bm3-18",
    question:
      "After a phagocyte digests a pathogen inside a phagosome, it may display fragments of the pathogen on its outer cell surface. How does this step link non-specific and specific immunity?",
    options: [
      "The displayed antigen fragments help activate lymphocytes with complementary receptors",
      "The fragments harden into a keratinised layer that blocks further bacterial entry",
      "The displayed fragments convert dissolved fibrinogen into an insoluble fibrin mesh",
      "The fragments act directly as antibiotics that burst nearby bacterial cell walls",
    ],
    answerIndex: 0,
    explanation:
      "By displaying digested pathogen antigen fragments on its surface, a phagocyte presents those foreign shapes to lymphocytes, helping activate the specific immune response. Students sometimes treat phagocytosis and lymphocyte activation as completely isolated steps rather than recognising how antigen display bridges the two.",
    difficulty: "challenge",
    hints: [
      "What are the surface molecules of a pathogen that lymphocytes recognise?",
      "Think about how a lymphocyte finds out what foreign pathogen has entered the tissues.",
    ],
    strategy: "Trace how non-specific phagocytes hand off information (antigens) to specific lymphocytes.",
    guideRef: "The Immune Response: Phagocytosis and Lymphocytes",
  },
  {
    id: "bio-disease-immunity-bm3-19",
    question:
      "HIV specifically infects and destroys helper T-lymphocytes. Why does untreated HIV infection leave a patient dangerously susceptible to many unrelated bacterial and fungal infections?",
    options: [
      "Destroying helper T-cells removes skin keratin and stops blood vessels from clotting",
      "Without helper T-cells to coordinate the immune response, specific immunity is severely crippled",
      "HIV converts helper T-cells into antibiotics that kill the patient's beneficial gut bacteria",
      "Loss of helper T-cells causes stomach pH to become strongly alkaline within a few hours",
    ],
    answerIndex: 1,
    explanation:
      "Helper T-cells coordinate the specific immune response; when HIV destroys them, the body can no longer mount effective targeted immune defences against other pathogens, leaving the person vulnerable to opportunistic infections. A frequent error is thinking HIV kills phagocytes directly or damages physical barriers like the skin.",
    difficulty: "challenge",
    hints: [
      "Recall the role of helper T-cells in coordinating immunity.",
      "If the coordinator cell is destroyed, what happens to the wider immune response?",
    ],
    strategy: "Connect HIV's specific cellular target (helper T-cells) to system-wide immunodeficiency.",
    guideRef: "The Immune Response: Phagocytosis and Lymphocytes",
  },
  {
    id: "bio-disease-immunity-bm3-20",
    question:
      "How is the human immune system able to produce antibodies complementary to a brand-new pathogen it has never encountered before?",
    options: [
      "Phagocytes copy the pathogen's DNA and insert it directly into B-lymphocyte nuclei",
      "Antibodies are flexible proteins that physically bend around any antigen they collide with",
      "The body already holds a vast repertoire of B-cells with different receptors, and the matching clone multiplies",
      "Memory cells inherited from both parents already store antibodies against every future mutation",
    ],
    answerIndex: 2,
    explanation:
      "During development, the body pre-builds an enormous repertoire of B-cells, each displaying a different receptor shape; when a novel pathogen arrives, only the B-cell with a complementary receptor binds and undergoes clonal expansion. A very common misconception is believing a single generic antibody moulds itself around a new antigen on contact.",
    difficulty: "challenge",
    hints: [
      "The immune system cannot predict future pathogens, so it relies on pre-existing variety.",
      "Only the B-cell whose receptor already fits the antigen gets selected to divide.",
    ],
    strategy: "Apply clonal selection logic: pre-existing receptor diversity is selected by the antigen.",
    guideRef: "The Immune Response: Phagocytosis and Lymphocytes",
  },
];

const p4Extra: MCQ[] = [
  {
    id: "bio-disease-immunity-bm4-11",
    question:
      "A student catches measles during an outbreak, recovers completely, and remains protected against measles for decades. Which specific category of immunity has the student gained?",
    options: [
      "Artificial active immunity",
      "Natural active immunity",
      "Natural passive immunity",
      "Artificial passive immunity",
    ],
    answerIndex: 1,
    explanation:
      "Because the student's own immune system produced antibodies and memory cells in response to an actual infection (not a vaccine), this is natural active immunity. Students often confuse natural active immunity (actual infection) with artificial active immunity (vaccination), even though both produce long-lasting memory cells.",
    difficulty: "warmup",
    hints: [
      "First decide: did the student make their own antibodies (active) or receive them from outside (passive)?",
      "Next decide: was the exposure through a real infection (natural) or a medical injection (artificial)?",
    ],
    strategy: "Use the two-step matrix: natural vs artificial, and active vs passive.",
    guideRef: "Active and Passive Immunity",
  },
  {
    id: "bio-disease-immunity-bm4-12",
    question:
      "How does a baby acquire natural passive immunity from its mother before and shortly after birth?",
    options: [
      "Maternal memory B-cells migrate into the baby's bone marrow to divide for life",
      "Maternal phagocytes cross the skin barrier during birth and engulf all infant pathogens",
      "Weakened pathogens pass through breast milk to trigger a rapid secondary response",
      "Maternal IgG antibodies cross the placenta and IgA antibodies pass in breast milk (colostrum)",
    ],
    answerIndex: 3,
    explanation:
      "Natural passive immunity is transferred when maternal IgG antibodies cross the placenta to the foetus and IgA antibodies are supplied in colostrum and breast milk, giving immediate protection while the newborn's own immune system matures. A common misconception is thinking the mother transfers memory cells, which would confer permanent rather than temporary protection.",
    difficulty: "warmup",
    hints: [
      "Passive immunity involves transferring ready-made antibodies, not memory cells or antigens.",
      "Recall the two natural routes from mother to foetus and newborn.",
    ],
    strategy: "Identify both maternal transfer pathways (placenta and breast milk) and the antibodies involved.",
    guideRef: "Active and Passive Immunity",
  },
  {
    id: "bio-disease-immunity-bm4-13",
    question:
      "Which statement accurately compares the speed of protection, memory-cell formation, and duration of active immunity versus passive immunity?",
    options: [
      "Active: slow onset, memory cells formed, long-lasting; Passive: immediate onset, no memory cells, short-lived",
      "Active: immediate onset, memory cells formed, short-lived; Passive: slow onset, no memory cells, long-lasting",
      "Active: slow onset, no memory cells, long-lasting; Passive: immediate onset, memory cells formed, short-lived",
      "Active: immediate onset, no memory cells, short-lived; Passive: slow onset, memory cells formed, long-lasting",
    ],
    answerIndex: 0,
    explanation:
      "Active immunity takes days to weeks to build because the host's lymphocytes must mount a response, but it forms memory cells for long-lasting protection; passive immunity works immediately using ready-made donor antibodies, forms no memory cells, and fades within weeks to months. Students frequently invert the onset speed, forgetting that passive immunity is actually faster at first even though it is shorter-lived.",
    difficulty: "core",
    hints: [
      "Which immunity type works right away because antibodies are already made?",
      "Which immunity type builds memory cells that persist for years?",
    ],
    strategy: "Check all three columns (speed, memory cells, duration) systematically to eliminate mismatches.",
    guideRef: "Active and Passive Immunity",
  },
  {
    id: "bio-disease-immunity-bm4-14",
    question:
      "Herd immunity requires approximately 95% of a population to be immune to measles, compared with about 80–85% for polio. What explains why measles needs a higher percentage?",
    options: [
      "Measles is caused by a bacterium, whereas polio is caused by a harmless protoctist",
      "Measles vaccines provide short-term passive immunity, whereas polio vaccines give active immunity",
      "Measles is more transmissible than polio, so fewer susceptible hosts can remain to break spread",
      "Measles antibodies are broken down within days, whereas polio antibodies last forever in plasma",
    ],
    answerIndex: 2,
    explanation:
      "The herd immunity threshold depends on a pathogen's transmissibility: because measles spreads much more easily between hosts than polio, a higher proportion (~95%) must be immune before transmission chains reliably break. A common misconception is assuming higher thresholds mean the vaccine does not stimulate active memory cells.",
    difficulty: "core",
    hints: [
      "Think about how easily one infected person passes measles compared with polio.",
      "A more contagious pathogen can still find susceptible hosts unless almost everyone is immune.",
    ],
    strategy: "Link herd immunity threshold percentage directly to pathogen transmissibility.",
    guideRef: "Vaccination and Herd Immunity",
  },
  {
    id: "bio-disease-immunity-bm4-15",
    question:
      "Two years after being vaccinated against a viral disease, a person's blood test shows that circulating antibody levels have fallen back close to baseline. Does this mean the person has lost immunity?",
    options: [
      "Yes, because immunity disappears completely as soon as primary antibody levels decline",
      "No, because long-lived memory cells persist and trigger a rapid, high secondary response on exposure",
      "Yes, because vaccines only supply passive donor antibodies that degrade within a few weeks",
      "No, because the dead pathogen from the vaccine remains alive inside blood vessels forever",
    ],
    answerIndex: 1,
    explanation:
      "Antibody concentrations naturally fall back toward baseline after the primary response, but long-lived memory B-cells persist for years and mount a fast, high-peaking secondary response if the real pathogen arrives. A common trap is reading low resting antibody levels on a graph as proof that active immunity has worn off.",
    difficulty: "core",
    hints: [
      "Look back at the primary-versus-secondary antibody graph between exposures.",
      "What stays behind in the body even after circulating antibodies decline?",
    ],
    strategy: "Separate resting antibody levels from persistent memory-cell readiness.",
    guideRef: "Vaccination and Herd Immunity",
  },
  {
    id: "bio-disease-immunity-bm4-16",
    question:
      "How does regular handwashing with soap and water help reduce the transmission of both viral and bacterial diseases?",
    options: [
      "Soap stimulates epidermal cells to secrete antigen-specific antibodies onto the palms",
      "Soap acts as an internal antibiotic that enters capillaries and bursts bacterial walls",
      "Soap disrupts lipid-enveloped viruses and physically removes bacteria from the skin",
      "Soap neutralises stomach acid so swallowed microbes cannot multiply in the gut",
    ],
    answerIndex: 2,
    explanation:
      "Washing hands with soap breaks down the outer envelope of lipid-enveloped viruses and physically lifts and rinses bacteria off the skin, breaking direct-contact and fomite transmission chains. Students often confuse external hygiene agents like soap with antibiotics (which act inside the body) or specific antibodies.",
    difficulty: "core",
    hints: [
      "Think about how soap interacts with greasy/lipid layers and particles on skin.",
      "Soap acts externally on the skin surface rather than inside the bloodstream.",
    ],
    strategy: "Identify the physical and chemical surface actions of soap during handwashing.",
    guideRef: "Controlling the Spread of Disease",
  },
  {
    id: "bio-disease-immunity-bm4-17",
    question:
      "A food-safety leaflet advises both refrigerating raw chicken and cooking it thoroughly before eating. Why is refrigeration alone not enough to eliminate the risk of Salmonella poisoning?",
    options: [
      "Refrigeration kills all bacteria instantly, whereas cooking only removes fungal toxins",
      "Refrigeration destroys human digestive enzymes, whereas cooking restores stomach acid",
      "Refrigeration removes bacterial antigens, whereas cooking prevents mosquito breeding",
      "Refrigeration only slows bacterial growth, whereas thorough cooking kills Salmonella bacteria",
    ],
    answerIndex: 3,
    explanation:
      "Low temperatures in a refrigerator slow bacterial enzyme activity and reproduction, limiting population growth, but they do not kill all Salmonella cells; thorough cooking reaches temperatures high enough to kill the bacteria. A common misconception is assuming chilling food kills bacteria in the same way that high heat does.",
    difficulty: "core",
    hints: [
      "Compare the effect of cold temperatures versus high temperatures on bacterial survival.",
      "Does a fridge kill bacteria, or simply slow down how fast they divide?",
    ],
    strategy: "Contrast slowing growth (refrigeration) with killing pathogens (thorough cooking).",
    guideRef: "Controlling the Spread of Disease",
  },
  {
    id: "bio-disease-immunity-bm4-18",
    question:
      "What is the main public-health purpose of pasteurising milk before distribution and sale?",
    options: [
      "To kill most pathogens in the milk without significantly altering its nutritional value",
      "To infuse the milk with ready-made maternal antibodies against waterborne cholera",
      "To add chlorine gas to the milk so that bacteria cannot transfer resistance plasmids",
      "To freeze milk solidly so that every bacterial cell wall shatters before bottling",
    ],
    answerIndex: 0,
    explanation:
      "Pasteurisation heats milk to a controlled temperature long enough to kill most harmful pathogens while preserving its nutritional value and taste. Students sometimes confuse pasteurisation (heat treatment for milk) with chlorination (chemical disinfection used for drinking water).",
    difficulty: "core",
    hints: [
      "Pasteurisation is a controlled heat-treatment step in food safety.",
      "Why is milk pasteurised rather than boiled for a very long time?",
    ],
    strategy: "Match pasteurisation to food safety: killing microbes while keeping nutrients intact.",
    guideRef: "Controlling the Spread of Disease",
  },
  {
    id: "bio-disease-immunity-bm4-19",
    question:
      "In a restaurant kitchen, a cook slices raw chicken on a wooden board and then immediately chops fresh lettuce for a salad on the same unwashed board. Which food-safety rule has been broken, and what is the primary hazard?",
    options: [
      "Failure to pasteurise raw vegetables, risking transmission of Plasmodium sporozoites",
      "Failure to chlorinate salad leaves, risking immediate viral mutation inside the fridge",
      "Failure to separate raw and ready-to-eat foods, risking cross-contamination with Salmonella",
      "Failure to drain standing water, risking Anopheles mosquitoes laying eggs on the board",
    ],
    answerIndex: 2,
    explanation:
      "Raw poultry can harbour Salmonella bacteria; using the same unwashed surface transfers bacteria onto raw lettuce that will not be cooked, causing cross-contamination. Students sometimes underestimate cross-contamination because they focus only on cooking the meat, forgetting that pathogens moved onto uncooked salad escape heat treatment.",
    difficulty: "challenge",
    hints: [
      "Will the fresh lettuce be cooked before customers eat it?",
      "Name the food-safety term for transferring pathogens from raw meat to ready-to-eat food.",
    ],
    strategy: "Trace pathogen transfer from contaminated raw poultry onto uncooked ready-to-eat food.",
    guideRef: "Controlling the Spread of Disease",
  },
  {
    id: "bio-disease-immunity-bm4-20",
    question:
      "Health authorities in a tropical region aim to reduce mosquito-borne diseases including malaria, dengue, and Zika. Which pair of vector-control methods targets BOTH adult mosquitoes and their breeding sites?",
    options: [
      "Chlorinating drinking water pipes combined with pasteurising all local dairy products",
      "Insecticide-treated bed nets and indoor spraying combined with draining standing water",
      "Prescribing routine antibiotics to healthy residents combined with handwashing posters",
      "Separating raw and cooked poultry combined with sterilising hospital surgical tools",
    ],
    answerIndex: 1,
    explanation:
      "Insecticide-treated bed nets and indoor residual spraying reduce adult mosquito biting and populations (especially Anopheles for malaria), while draining standing water eliminates stagnant breeding sites needed for mosquito larvae (controlling dengue, Zika, and malaria). A common trap is picking water chlorination or antibiotics, neither of which controls mosquito vectors or viral/protoctist transmission.",
    difficulty: "challenge",
    hints: [
      "Mosquitoes lay eggs in stagnant water and bite humans indoors at night.",
      "Eliminate any pair designed for foodborne or faecal–oral diseases instead of vectors.",
    ],
    strategy: "Match each public-health intervention to the exact transmission chain of vector-borne diseases.",
    guideRef: "Controlling the Spread of Disease",
  },
];

const paper5Questions: MCQ[] = [
  {
    id: "bio-disease-immunity-bm5-01",
    question:
      "Who discovered the first antibiotic, penicillin, in 1928, and from which organism was it originally isolated?",
    options: [
      "Louis Pasteur, isolated from the bacterium Vibrio cholerae",
      "Edward Jenner, isolated from the protoctist Plasmodium",
      "Alexander Fleming, isolated from the mould Penicillium",
      "Charles Darwin, isolated from the bacterium Salmonella typhi",
    ],
    answerIndex: 2,
    explanation:
      "Alexander Fleming discovered penicillin in 1928 after noticing that the mould (fungus) Penicillium inhibited bacterial growth around it on an agar plate. Students sometimes mistakenly think penicillin comes from a bacterium rather than a fungus, or confuse Fleming with Pasteur (pasteurisation).",
    difficulty: "warmup",
    hints: [
      "Look closely at the name 'penicillin' to spot the source organism.",
      "Penicillium is a mould (fungus), not a bacterium or protoctist.",
    ],
    strategy: "Connect the drug name (penicillin) to its fungal source (Penicillium) and discoverer (Fleming).",
    guideRef: "Antibiotics and Antibiotic Resistance",
  },
  {
    id: "bio-disease-immunity-bm5-02",
    question:
      "How does the medical role of an antibiotic differ from that of a vaccine?",
    options: [
      "An antibiotic treats an active bacterial infection, whereas a vaccine prevents disease beforehand",
      "An antibiotic creates lifelong memory cells, whereas a vaccine kills bacteria directly on contact",
      "An antibiotic cures viral infections rapidly, whereas a vaccine works only against skin fungi",
      "An antibiotic supplies ready-made passive antibodies, whereas a vaccine dissolves blood clots",
    ],
    answerIndex: 0,
    explanation:
      "Antibiotics are drugs taken to treat a bacterial disease after infection by killing bacteria or stopping them reproducing inside the body, whereas vaccines prevent disease in advance by stimulating active immunity and memory cells. A very common student mistake is confusing antibiotics with antibodies or claiming antibiotics prevent future viral infections.",
    difficulty: "warmup",
    hints: [
      "Think about timing: prevention before illness versus treatment after infection.",
      "Do antibiotics trigger memory B-cells, or do they act directly on bacteria?",
    ],
    strategy: "Keep three similar terms strictly separate: vaccines (prevent), antibiotics (kill bacteria), antibodies (immune proteins).",
    guideRef: "Antibiotics and Antibiotic Resistance",
  },
  {
    id: "bio-disease-immunity-bm5-03",
    question:
      "How does penicillin destroy growing bacterial cells inside a patient without bursting the patient's own body cells?",
    options: [
      "It dissolves bacterial nuclei while human nuclei stay protected by keratinised membranes",
      "It destroys viral protein coats inside bacteria without entering normal human blood plasma",
      "It converts bacterial cytoplasm into insoluble fibrin clots that burst only bacterial cells",
      "It disrupts bacterial cell-wall building so bacteria burst, while human cells have no cell wall",
    ],
    answerIndex: 3,
    explanation:
      "Penicillin interferes with construction of the bacterial cell wall, causing growing bacteria to burst; human animal cells have no cell wall, so penicillin damages the pathogen without harming the host's cells. Students often wrongly say human cells have cellulose walls or that penicillin targets bacterial nuclei (bacteria have no nucleus).",
    difficulty: "core",
    hints: [
      "Identify a structural layer present around bacterial cells that animal cells completely lack.",
      "Without this structural layer, osmotic pressure causes a growing bacterium to burst.",
    ],
    strategy: "Use selective toxicity: target a bacterial feature absent from human cells.",
    guideRef: "Antibiotics and Antibiotic Resistance",
  },
  {
    id: "bio-disease-immunity-bm5-04",
    question:
      "Some antibiotics stop bacterial infections by blocking bacterial protein synthesis rather than disrupting cell walls. Why do these drugs avoid shutting down protein synthesis in human cells?",
    options: [
      "Human body cells stop synthesising proteins once the skin epidermis matures",
      "Human cells use slightly different protein-synthesis machinery than bacterial cells",
      "Human blood plasma breaks down antibiotics before they can touch any human cell",
      "Human phagocytes surround every human organ with an antibiotic-proof fibrin layer",
    ],
    answerIndex: 1,
    explanation:
      "Antibiotics that block protein synthesis exploit structural differences between prokaryotic bacterial machinery (ribosomes) and eukaryotic human cell machinery, selectively inhibiting the pathogen without harming the patient. A common misconception is thinking antibiotics physically cannot contact human cells, when they actually circulate throughout body tissues.",
    difficulty: "core",
    hints: [
      "Both human cells and bacteria make proteins, so how can a drug affect only one?",
      "Remember that bacteria are prokaryotes while humans are eukaryotes with slightly different cellular machinery.",
    ],
    strategy: "Explain selective drug action via molecular differences between prokaryotic and eukaryotic cells.",
    guideRef: "Antibiotics and Antibiotic Resistance",
  },
  {
    id: "bio-disease-immunity-bm5-05",
    question:
      "A patient with seasonal influenza asks their doctor for antibiotics. Besides being useless against the influenza virus, why is prescribing antibiotics in this situation harmful at the population level?",
    options: [
      "Unnecessary antibiotics apply selection pressure to bacteria in the body, promoting antibiotic resistance",
      "Antibiotics cause the influenza virus to grow a bacterial cell wall and become MRSA",
      "Antibiotics immediately destroy all of the patient's memory B-cells and helper T-cells",
      "Antibiotics neutralise stomach hydrochloric acid so influenza spreads through drinking water",
    ],
    answerIndex: 0,
    explanation:
      "Every unnecessary course of antibiotics exposes bacteria already living in or on the body to selection pressure, killing susceptible strains and allowing resistant mutants to survive and multiply. Students sometimes mistakenly think antibiotics make the virus itself resistant, whereas antibiotics have no target on viruses and instead select for resistant bacteria.",
    difficulty: "core",
    hints: [
      "Even during a viral illness, harmless or bystander bacteria are still present in the body.",
      "What evolutionary pressure does unnecessary antibiotic use apply to those bacteria?",
    ],
    strategy: "Link inappropriate prescribing for viruses to increased selection pressure on bacterial populations.",
    guideRef: "Antibiotics and Antibiotic Resistance",
  },
  {
    id: "bio-disease-immunity-bm5-06",
    question:
      "Because viruses are non-cellular and reproduce inside host cells, antibiotics cannot cure viral diseases. Which list contains valid ways viral infections are prevented or managed?",
    options: [
      "High-dose penicillin, blood clotting cascades, and milk pasteurisation",
      "Broad-spectrum antibiotics, lysozyme eye drops, and agar incubation",
      "Chlorinated drinking water, insect bed nets, and plasmid transfer",
      "The host immune system, preventive vaccination, and specific antiviral drugs",
    ],
    answerIndex: 3,
    explanation:
      "Viral infections are tackled by the body's own immune response, prevented using vaccines that generate memory cells, or treated with specific antiviral drugs (not antibacterial antibiotics). A frequent mistake is assuming that simply increasing the dose of an antibiotic will eventually kill a virus.",
    difficulty: "core",
    hints: [
      "Eliminate any option containing antibiotics or antibacterial enzymes like lysozyme.",
      "Recall the three approaches named for dealing with viral pathogens.",
    ],
    strategy: "Distinguish antibacterial treatments from immune, vaccine, and antiviral approaches.",
    guideRef: "Antibiotics and Antibiotic Resistance",
  },
  {
    id: "bio-disease-immunity-bm5-07",
    question:
      "Which sequence accurately represents how an antibiotic-resistant bacterial population evolves by natural selection?",
    options: [
      "Antibiotic induces mutations -> all bacteria survive exposure -> plasmids disappear -> host develops active immunity",
      "Bacteria choose to resist -> cell walls thicken rapidly -> antibiotic stops working -> random mutations begin later",
      "Random mutation creates variation -> antibiotic kills susceptible cells -> resistant survivors reproduce -> population is resistant",
      "Resistant bacteria die first -> susceptible cells divide -> antibiotic selects viruses -> hospital MRSA spreads",
    ],
    answerIndex: 2,
    explanation:
      "Antibiotic resistance evolves by classic natural selection: random mutation produces genetic variation, the antibiotic acts as a selection pressure killing non-resistant bacteria, resistant bacteria survive and divide rapidly, and the resistance allele spreads through the population. Students frequently lose exam marks by putting the antibiotic before the mutation, implying the drug causes resistance.",
    difficulty: "core",
    hints: [
      "Use the natural selection framework: variation -> selection pressure -> survival -> reproduction.",
      "Mutation must come FIRST before the antibiotic is applied.",
    ],
    strategy: "Always check that random mutation precedes antibiotic selection.",
    guideRef: "Antibiotics and Antibiotic Resistance",
  },
  {
    id: "bio-disease-immunity-bm5-08",
    question:
      "An exam candidate writes: 'When exposed to penicillin, the bacteria adapt by deliberately mutating their DNA so they can become resistant.' What is the fundamental scientific error in this statement?",
    options: [
      "Bacteria contain no DNA and therefore cannot inherit any resistant characteristics",
      "Mutations happen randomly by chance before exposure; the antibiotic only selects pre-existing resistant cells",
      "Penicillin works only on viruses, so bacteria never evolve resistance to penicillin",
      "Resistant bacteria cannot reproduce after surviving penicillin, so resistance never spreads",
    ],
    answerIndex: 1,
    explanation:
      "Bacteria do not 'try' to resist, and the antibiotic does not cause or direct the mutation; a random mutation conferring resistance arises by chance beforehand, and the antibiotic merely selects for those already-resistant survivors. Writing that bacteria 'become immune' or 'mutate in order to survive' is one of the most heavily penalised misconceptions in IGCSE Biology.",
    difficulty: "challenge",
    hints: [
      "Can organisms decide to mutate in response to a threat?",
      "Separate what creates variation (random mutation) from what filters it (the antibiotic).",
    ],
    strategy: "Spot and reject teleological ('trying to adapt') explanations of natural selection.",
    guideRef: "Antibiotics and Antibiotic Resistance",
  },
  {
    id: "bio-disease-immunity-bm5-09",
    question:
      "Aside from passing resistance genes vertically to daughter cells during rapid division, how can antibiotic resistance genes spread horizontally between different bacteria?",
    options: [
      "Via Y-shaped antibodies released from plasma cells into blood plasma",
      "Via digestive enzymes released when lysosomes fuse with phagosomes",
      "Via insoluble fibrin fibres bridging cut edges of damaged blood vessels",
      "Via small circular rings of DNA called plasmids transferred between bacteria",
    ],
    answerIndex: 3,
    explanation:
      "In addition to vertical inheritance during cell division, resistance genes can pass directly between bacterial cells on small circular rings of DNA called plasmids, accelerating the spread of resistance. Students sometimes confuse plasmids with phagosomes or plasma cells because the names sound similar.",
    difficulty: "core",
    hints: [
      "Recall the small circular extra DNA structures found in prokaryotic bacterial cells.",
      "Do not confuse this DNA ring with antibody-secreting plasma cells.",
    ],
    strategy: "Link horizontal gene transfer in bacteria specifically to plasmids.",
    guideRef: "Antibiotics and Antibiotic Resistance",
  },
  {
    id: "bio-disease-immunity-bm5-10",
    question:
      "What does the acronym MRSA stand for, and why is it a major concern in hospitals?",
    options: [
      "Methicillin-resistant Staphylococcus aureus; very few antibiotics still work against it, making hospital infections dangerous",
      "Malaria-resistant Salmonella agent; it spreads through hospital water pipes and resists chlorination",
      "Mucus-resistant Streptococcus amoeba; it destroys airway cilia and cannot be killed by soap",
      "Mould-resistant skin antigen; it causes superficial athlete's foot that never responds to vaccines",
    ],
    answerIndex: 0,
    explanation:
      "MRSA stands for methicillin-resistant Staphylococcus aureus, a well-known antibiotic-resistant bacterial 'superbug' that causes dangerous hospital-acquired infections because very few effective antibiotics remain to treat it. A common misconception is thinking MRSA is a virus or thinking 'resistant' means resistant to human handwashing rather than resistant to antibiotics.",
    difficulty: "core",
    hints: [
      "The first two letters stand for an antibiotic (methicillin) and 'resistant'.",
      "MRSA is a bacterial superbug associated with hospital-acquired infections.",
    ],
    strategy: "Decode the full name of MRSA and connect resistance to limited treatment options.",
    guideRef: "Antibiotics and Antibiotic Resistance",
  },
  {
    id: "bio-disease-immunity-bm5-11",
    question:
      "A patient prescribed a 10-day antibiotic course for a bacterial throat infection feels completely better on day 3 and stops taking the tablets. Why does stopping early increase the likelihood of antibiotic resistance?",
    options: [
      "Stopping early destroys the patient's memory B-cells before primary immunity finishes",
      "The weakest bacteria died first, leaving hardier partly-resistant bacteria alive to multiply",
      "Unused antibiotic tablets mutate inside the body into resistant bacterial plasmids",
      "Stopping early turns remaining bacterial cells into non-cellular viruses immune to drugs",
    ],
    answerIndex: 1,
    explanation:
      "Symptoms ease after a few days because the most susceptible bacteria have been killed, but hardier, partly-resistant bacteria are still alive; stopping early removes the drug before they are eradicated, allowing these survivors to reproduce and pass on resistance. Patients often wrongly assume 'feeling better' means every last pathogen has been eliminated.",
    difficulty: "core",
    hints: [
      "Which bacteria in the population die first during days 1–3, and which survive longest?",
      "If treatment stops on day 3, which variants are left behind to divide?",
    ],
    strategy: "Trace differential survival across a course of treatment to explain why finishing the course matters.",
    guideRef: "Antibiotics and Antibiotic Resistance",
  },
  {
    id: "bio-disease-immunity-bm5-12",
    question:
      "Why do public-health specialists recommend restricting the widespread routine use of antibiotics in livestock farming and agriculture?",
    options: [
      "Agricultural antibiotics dissolve the cellulose cell walls of farm crops and reduce yields",
      "Giving antibiotics to livestock eliminates maternal antibodies from unpasteurised milk",
      "Routine farm use selects for resistant bacterial strains that can spread to humans via food or the environment",
      "Farm antibiotics attract Anopheles mosquitoes and increase malaria transmission around barns",
    ],
    answerIndex: 2,
    explanation:
      "Using large quantities of antibiotics routinely in agriculture acts as a constant selection pressure in animal guts and soil, selecting for resistant bacteria that can reach human populations through meat, waste, or water. Students sometimes overlook farming because they assume resistance arises solely inside human hospitals.",
    difficulty: "core",
    hints: [
      "Apply the same natural-selection logic used in human medicine to bacteria living in farm animals.",
      "How could resistant bacteria from livestock eventually infect humans?",
    ],
    strategy: "Recognise that antibiotic selection pressure operates wherever antibiotics are overused, including farming.",
    guideRef: "Antibiotics and Antibiotic Resistance",
  },
  {
    id: "bio-disease-immunity-bm5-13",
    question:
      "Which pair of hospital measures is most effective for limiting the spread of antibiotic-resistant bacteria such as MRSA from infected patients to vulnerable patients?",
    options: [
      "Strict handwashing with equipment sterilisation, combined with isolating infected patients",
      "Giving every patient preventive penicillin daily, combined with stopping routine handwashing",
      "Incubating all hospital linen at 37 °C, combined with sharing surgical instruments between wards",
      "Replacing all vaccines with antivenom injections, combined with sealing ward windows shut",
    ],
    answerIndex: 0,
    explanation:
      "Strict hospital hygiene (regular handwashing, sterilising medical equipment) and isolating patients carrying resistant strains break direct-contact and fomite transmission chains. Giving preventive antibiotics to everyone would worsen resistance by increasing selection pressure rather than stopping spread.",
    difficulty: "core",
    hints: [
      "How does MRSA move between patients on a hospital ward?",
      "Think about hygiene and physical separation rather than adding more antibiotics.",
    ],
    strategy: "Match hospital infection control directly to breaking contact and fomite transmission.",
    guideRef: "Controlling the Spread of Disease",
  },
  {
    id: "bio-disease-immunity-bm5-14",
    question:
      "When culturing bacteria on agar plates in a laboratory, what is the two-part purpose of following aseptic technique?",
    options: [
      "To supply extra anaerobic conditions and encourage rapid viral replication on agar",
      "To keep the incubator above 37 °C and increase bacterial mutation rates deliberately",
      "To dissolve bacterial cell walls early and convert agar into insoluble fibrin",
      "To prevent unwanted microbes contaminating the culture and stop cultured microbes escaping",
    ],
    answerIndex: 3,
    explanation:
      "Aseptic technique protects both the experiment and the experimenter: it keeps unwanted environmental microbes out of the agar culture (avoiding contamination) and prevents cultured bacteria from escaping into the lab. Students frequently remember keeping contaminants out, while forgetting the safety goal of preventing cultured microbes escaping.",
    difficulty: "warmup",
    hints: [
      "Think about safety in BOTH directions: outside -> plate, and plate -> outside.",
      "Contamination ruins results, while escaping bacteria pose a health hazard.",
    ],
    strategy: "Recall both halves of aseptic technique: no microbes getting in, no cultured microbes getting out.",
    guideRef: "Antibiotics and Antibiotic Resistance",
  },
  {
    id: "bio-disease-immunity-bm5-15",
    question:
      "During an aseptic practical, why does a student pass the metal inoculating loop through a hot Bunsen flame before transferring bacteria and briefly flame the neck of the culture bottle?",
    options: [
      "To melt the solid agar jelly so transferred bacteria sink rapidly beneath the nutrient surface",
      "To raise the cultured bacteria to 37 °C so human pathogens multiply more quickly on the plate",
      "To sterilise the loop and create rising air currents stopping airborne microbes entering the bottle",
      "To remove all oxygen gas from the culture bottle so anaerobic bacteria can grow without competition",
    ],
    answerIndex: 2,
    explanation:
      "Flaming the metal loop kills any microbes on its surface (sterilising it), and briefly flaming the bottle neck warms the air to create an upward convection current that keeps airborne contaminants from dropping into the culture. A common trap is confusing sterilisation of equipment with heating the culture itself to speed up growth.",
    difficulty: "core",
    hints: [
      "What does intense heat do to unwanted microbes sitting on a metal loop?",
      "Warm air rising out of a bottle neck makes it harder for airborne dust and spores to fall in.",
    ],
    strategy: "Link every aseptic action (flaming loop and bottle neck) to preventing contamination.",
    guideRef: "Antibiotics and Antibiotic Resistance",
  },
  {
    id: "bio-disease-immunity-bm5-16",
    question:
      "After inoculating an agar Petri dish, why is the lid secured with a few short strips of tape rather than sealed completely all the way around its rim?",
    options: [
      "Complete sealing blocks sunlight needed for bacterial photosynthesis on agar",
      "Leaving small gaps lets oxygen enter so harmful anaerobic bacteria are not favoured",
      "Small gaps allow antibiotics to evaporate safely out of the incubator overnight",
      "Tape placed all around the rim causes the agar jelly to turn acidic and melt",
    ],
    answerIndex: 1,
    explanation:
      "Taping the lid at a few points stops it from falling off accidentally while leaving small gaps for oxygen to enter; sealing a dish airtight creates anaerobic conditions that favour the growth of dangerous anaerobic pathogens. Students often guess that sealing tightly is safer, forgetting the hazard of culturing anaerobes.",
    difficulty: "core",
    hints: [
      "What gas is blocked if you tape completely around the entire edge of the dish?",
      "Which dangerous category of bacteria thrives in oxygen-free conditions?",
    ],
    strategy: "Connect partial taping to maintaining aerobic conditions and preventing harmful anaerobes.",
    guideRef: "Antibiotics and Antibiotic Resistance",
  },
  {
    id: "bio-disease-immunity-bm5-17",
    question:
      "In school biology laboratories, inoculated agar plates are incubated at no more than 25 °C instead of human body temperature (37 °C). What is the safety reason for this temperature limit?",
    options: [
      "All bacteria die instantly above 25 °C because their enzymes denature completely",
      "Agar growth medium boils and evaporates into steam whenever heated above 25 °C",
      "Antibiotic paper discs lose all chemical activity at temperatures between 26 °C and 37 °C",
      "Keeping temperatures at or below 25 °C avoids favouring harmful human pathogens adapted to 37 °C",
    ],
    answerIndex: 3,
    explanation:
      "Many harmful human pathogens grow optimally near human body temperature (37 °C); incubating school plates at 25 °C or lower slows or prevents the growth of these dangerous human pathogens while still allowing safer environmental bacteria to grow. A common error is claiming bacteria cannot survive at 37 °C, when human pathogens actually thrive there.",
    difficulty: "core",
    hints: [
      "What is normal human body temperature, and what types of bacteria thrive at that temperature?",
      "Does 25 °C kill bacteria, or does it avoid giving human pathogens their optimum temperature?",
    ],
    strategy: "Compare 25 °C school incubation with 37 °C human body temperature.",
    guideRef: "Antibiotics and Antibiotic Resistance",
  },
  {
    id: "bio-disease-immunity-bm5-18",
    question:
      "During an aseptic practical, a student removes a Petri-dish lid completely onto the bench for 30 seconds and immediately dips a red-hot flamed inoculating loop into the bacterial broth. Which two errors will result?",
    options: [
      "Airborne microbes can contaminate the exposed agar, and the hot loop will kill the desired bacteria",
      "Anaerobic pathogens will grow from excess oxygen, and the hot loop will create resistant plasmids",
      "Antibiotics will evaporate from the broth, and the exposed agar will clot like fibrin",
      "The exposed broth will turn into a virus, and the cold air will sterilise the bench completely",
    ],
    answerIndex: 0,
    explanation:
      "Lifting a Petri-dish lid only slightly minimises exposure to airborne microbes, so leaving it wide open invites contamination; meanwhile, a flamed loop must cool before touching the culture or its heat will kill the bacteria being transferred. Students often remember to flame the loop thoroughly yet forget that it must cool before picking up live bacteria.",
    difficulty: "challenge",
    hints: [
      "Why do aseptic rules specify lifting the lid only a little rather than placing it down?",
      "What happens to live bacteria if you touch them with glowing red-hot metal?",
    ],
    strategy: "Evaluate each departure from aseptic protocol separately to identify both resulting faults.",
    guideRef: "Antibiotics and Antibiotic Resistance",
  },
  {
    id: "bio-disease-immunity-bm5-19",
    question:
      "Four paper discs soaked in equal concentrations of antibiotics W, X, Y, and Z are placed on an agar plate seeded evenly with one bacterial strain. After 48 hours at 25 °C, clear zones of inhibition measure: W = 0 mm, X = 10 mm, Y = 18 mm, Z = 12 mm. Which conclusion is best supported?",
    options: [
      "Antibiotic W is the most effective because bacterial colonies grew closest to the disc",
      "Antibiotic X inhibited bacterial growth more effectively than both Y and Z",
      "The bacterial strain is most susceptible to antibiotic Y and appears resistant to antibiotic W",
      "All four antibiotics would produce identical clear zones against influenza virus on agar",
    ],
    answerIndex: 2,
    explanation:
      "A clear zone of inhibition shows where the diffusing antibiotic prevented bacterial growth, so the largest clear zone (Y at 18 mm) indicates the greatest effectiveness, while a 0 mm zone (W) indicates resistance. A frequent student mistake is reading the smallest zone or heaviest growth near the disc as 'stronger' activity.",
    difficulty: "challenge",
    hints: [
      "What does a clear ring with no bacterial colonies around an antibiotic disc represent?",
      "Compare 0 mm (bacteria growing right up to the disc) with 18 mm (wide bacteria-free ring).",
    ],
    strategy: "Larger clear zone = greater bacterial inhibition; 0 mm zone = bacterial resistance.",
    guideRef: "Antibiotics and Antibiotic Resistance",
  },
  {
    id: "bio-disease-immunity-bm5-20",
    question:
      "Alongside reducing unnecessary prescriptions and completing courses, why do health organisations recommend developing new antibiotics and rotating which antibiotics are used?",
    options: [
      "Rotating antibiotics causes resistant bacteria to lose their DNA and turn into harmless fungi",
      "Rotating reduces continuous selection pressure for one resistance gene, while new drugs provide alternatives",
      "New antibiotics train human B-lymphocytes to permanently remember every bacterial mutation",
      "Rotating different antibiotics allows them to destroy non-cellular viruses inside host cells",
    ],
    answerIndex: 1,
    explanation:
      "Rotating antibiotics reduces sustained selection pressure favouring resistance to any single drug, slowing resistance buildup, while developing new antibiotics ensures effective treatments remain available against resistant strains. A common misconception is thinking antibiotic rotation directly reverses past mutations or makes antibiotics effective against viruses.",
    difficulty: "challenge",
    hints: [
      "If one antibiotic is used nonstop for years, what happens to selection pressure for resistance to it?",
      "Why are new drugs still needed when superbugs like MRSA emerge?",
    ],
    strategy: "Connect antibiotic rotation and drug development to managing selection pressure and preserving treatment options.",
    guideRef: "Antibiotics and Antibiotic Resistance",
  },
];

const paper6Questions: MCQ[] = [
  {
    id: "bio-disease-immunity-bm6-01",
    question:
      "A town has a total population of 40,000 people. Measles requires approximately 95% of the population to be immune to achieve herd immunity. What is the minimum number of immune residents needed to reach this threshold?",
    options: [
      "34,000 residents",
      "38,000 residents",
      "36,000 residents",
      "39,500 residents",
    ],
    answerIndex: 1,
    explanation:
      "95% of 40,000 equals 0.95 x 40,000 = 38,000 immune residents (leaving at most 5%, or 2,000 people, susceptible). A common trap is using the 85% polio threshold (34,000) or subtracting only 500 instead of 5% of 40,000 (giving 39,500).",
    difficulty: "core",
    hints: [
      "Convert 95% to a decimal (0.95) or calculate 5% of 40,000 first.",
      "5% of 40,000 is 2,000; subtract that from 40,000.",
    ],
    strategy: "Compute 5% of the population and subtract from 100% for quick, accurate checking.",
    guideRef: "Vaccination and Herd Immunity",
  },
  {
    id: "bio-disease-immunity-bm6-02",
    question:
      "In a city of 50,000 people, 43,000 residents are immune to both polio (herd immunity threshold ~80–85%) and measles (threshold ~95%). Calculate the percentage immunity and identify the likely herd-immunity status.",
    options: [
      "86% immune — herd immunity is achieved for both polio and measles",
      "82% immune — herd immunity is achieved for measles, but not for polio",
      "86% immune — herd immunity is achieved for neither polio nor measles",
      "86% immune — herd immunity is achieved for polio, but not for measles",
    ],
    answerIndex: 3,
    explanation:
      "Percentage immunity = (43,000 / 50,000) x 100% = 86%. Since 86% exceeds polio's ~80–85% threshold but falls short of measles's ~95% threshold, herd immunity protects the city against polio outbreaks but not measles outbreaks. A common error is assuming any majority above 80% automatically confers herd immunity for every disease.",
    difficulty: "core",
    hints: [
      "Divide 43,000 by 50,000 and multiply by 100 to get the percentage.",
      "Compare your percentage separately against 80–85% (polio) and 95% (measles).",
    ],
    strategy: "Calculate the exact percentage first, then test it against each pathogen's threshold.",
    guideRef: "Vaccination and Herd Immunity",
  },
  {
    id: "bio-disease-immunity-bm6-03",
    question:
      "An antibiotic disc placed on a bacterial agar lawn produces a circular clear zone of inhibition with a total diameter of 20 mm. Using pi = 3.14, what is the area of this clear zone?",
    options: [
      "314 mm²",
      "1256 mm²",
      "62.8 mm²",
      "31.4 mm²",
    ],
    answerIndex: 0,
    explanation:
      "First halve the diameter to get the radius: r = 20 / 2 = 10 mm. Then apply Area = pi x r² = 3.14 x 10² = 3.14 x 100 = 314 mm². The classic exam trap is squaring the diameter directly (3.14 x 20² = 1256 mm²) or calculating circumference (2 x 3.14 x 10 = 62.8 mm) instead of area.",
    difficulty: "challenge",
    hints: [
      "Check whether the question gives radius or diameter before using Area = pi x r².",
      "Halve 20 mm to find r = 10 mm, then square 10 before multiplying by 3.14.",
    ],
    strategy: "Always convert diameter to radius (r = d / 2) before substituting into pi x r².",
    guideRef: "Antibiotics and Antibiotic Resistance",
  },
  {
    id: "bio-disease-immunity-bm6-04",
    question:
      "On an agar plate of bacteria, Antibiotic P produces a circular clear zone of radius 6 mm, while Antibiotic Q produces a clear zone of radius 12 mm. How many times larger is the clear-zone area of Antibiotic Q than that of Antibiotic P?",
    options: [
      "2 times larger",
      "6 times larger",
      "4 times larger",
      "8 times larger",
    ],
    answerIndex: 2,
    explanation:
      "Area is proportional to radius squared (pi x r²): Area_P = 36 x pi mm² and Area_Q = 144 x pi mm², so 144 / 36 = 4 times larger. Doubling the radius quadruples the area; the most common student trap is assuming doubling the radius simply doubles the area (2 times larger).",
    difficulty: "challenge",
    hints: [
      "Write down pi x r² for both discs and take their ratio (pi cancels out).",
      "Compare 12² with 6² rather than comparing 12 with 6 linearly.",
    ],
    strategy: "Use area scaling: multiplying radius by k multiplies circular area by k².",
    guideRef: "Antibiotics and Antibiotic Resistance",
  },
  {
    id: "bio-disease-immunity-bm6-05",
    question:
      "To compare three antibiotics on an agar plate of bacteria, a student places three antibiotic-soaked discs and a fourth identical paper disc soaked only in sterile distilled water. Why is the sterile water disc included?",
    options: [
      "To supply water nutrients that speed up bacterial cell-wall formation across the dish",
      "As a negative control to confirm that the paper disc and water alone do not inhibit growth",
      "To act as a bacterial vaccine stimulating memory cells inside the agar lawn",
      "To sterilise the surrounding agar so airborne fungi cannot land near the antibiotic discs",
    ],
    answerIndex: 1,
    explanation:
      "The sterile water disc serves as a negative control: if no clear zone forms around it, the student can conclude that the clear zones around the other discs are caused by the antibiotics rather than by the paper disc itself or moisture. A common trap in practical questions is describing a control as 'to make it a fair test' without explaining what variable it rules out.",
    difficulty: "challenge",
    hints: [
      "Ask what you could NOT rule out if the paper disc itself contained a chemical that killed bacteria.",
      "What experimental role does a disc with no active drug play?",
    ],
    strategy: "State the exact purpose of a negative control: confirm the observed effect comes only from the independent variable.",
    guideRef: "Antibiotics and Antibiotic Resistance",
  },
  {
    id: "bio-disease-immunity-bm6-06",
    question:
      "A person is exposed to Antigen A on day 0. On day 35, the same person is exposed simultaneously to Antigen A and a completely unfamiliar Antigen B. How will antibody concentrations against Antigen A and Antigen B behave after day 35?",
    options: [
      "Antigen A triggers a rapid, high secondary response, while Antigen B triggers a slower, lower primary response",
      "Both Antigen A and Antigen B trigger identical rapid, high secondary peaks because memory cells are active",
      "Antigen B blocks all memory cells, so antibody levels against Antigen A remain zero after day 35",
      "Neither antigen triggers antibody production because phagocytes clear both before lymphocytes respond",
    ],
    answerIndex: 0,
    explanation:
      "Memory B-cells are antigen-specific: the person already possesses memory cells complementary to Antigen A (giving a rapid, high secondary response), whereas Antigen B is encountered for the first time and can only trigger a slower, smaller primary response. A common misconception is thinking memory cells produced after one infection speed up responses to all unrelated antigens.",
    difficulty: "challenge",
    hints: [
      "Are memory cells specific to one antigen shape or general to all antigens?",
      "Decide separately whether day 35 is a first or second exposure for Antigen A and for Antigen B.",
    ],
    strategy: "Track each antigen independently: prior exposure = secondary response; first exposure = primary response.",
    guideRef: "The Immune Response: Phagocytosis and Lymphocytes",
  },
  {
    id: "bio-disease-immunity-bm6-07",
    question:
      "Two unvaccinated hikers suffer deep wounds contaminated with soil carrying tetanus bacteria. Hiker 1 is injected with tetanus immunoglobulin (ready-made antibodies), while Hiker 2 receives only a tetanus vaccine. How will their blood anti-tetanus antibody levels compare over the first 48 hours?",
    options: [
      "Hiker 2 has high antibody levels immediately, while Hiker 1 waits weeks for clonal expansion",
      "Both hikers show identical high antibody peaks within hours because both received injections",
      "Hiker 1 produces memory B-cells within 48 hours, whereas Hiker 2 never produces antibodies",
      "Hiker 1 has high antibody levels immediately, while Hiker 2 still has very low levels during the slow primary response",
    ],
    answerIndex: 3,
    explanation:
      "Tetanus immunoglobulin provides artificial passive immunity with immediate high levels of ready-made antibodies (vital for fast-acting toxin), whereas a vaccine stimulates artificial active immunity whose primary response takes days to weeks to reach protective antibody levels. Students often assume a vaccine works instantaneously simply because it is injected.",
    difficulty: "challenge",
    hints: [
      "Distinguish what is inside each syringe: ready-made antibodies versus antigens.",
      "Compare the onset speed of passive immunity with a primary active immune response.",
    ],
    strategy: "Compare artificial passive (immediate) against artificial active (slow primary onset) over the 48-hour window.",
    guideRef: "Active and Passive Immunity",
  },
  {
    id: "bio-disease-immunity-bm6-08",
    question:
      "Two years after receiving ONLY an injection of tetanus immunoglobulin (with no tetanus vaccination), a patient suffers another deep wound exposed to tetanus toxin. Why does the patient NOT mount a rapid secondary immune response?",
    options: [
      "The injected donor antibodies permanently destroyed the patient's own B-lymphocytes",
      "Donor antibodies mutated into non-specific phagocytes that ignore tetanus toxin",
      "The borrowed antibodies were broken down within months and no memory cells were ever formed",
      "Passive antibodies remain effective for years against viruses, but not against bacterial toxins",
    ],
    answerIndex: 2,
    explanation:
      "Artificial passive immunity introduces external antibodies without stimulating the recipient's own B-lymphocytes, so no memory cells are created; once the donor antibodies are broken down over weeks to months, the body has no enhanced response on future exposure. A frequent trap is assuming any medical injection confers long-term memory immunity like a vaccine.",
    difficulty: "challenge",
    hints: [
      "Which cells are essential for a fast secondary immune response?",
      "Does passive immunity create those cells, and how long do borrowed antibodies survive?",
    ],
    strategy: "Link absence of memory cells plus antibody breakdown to the short duration of passive immunity.",
    guideRef: "Active and Passive Immunity",
  },
  {
    id: "bio-disease-immunity-bm6-09",
    question:
      "After severe flooding damages a city's sanitation system, raw sewage enters the drinking-water supply, triggering outbreaks of cholera (Vibrio cholerae) and typhoid (Salmonella typhi). Which pair of water-treatment measures directly breaks this faecal–oral transmission route?",
    options: [
      "Filtration to remove particles and pathogens, combined with chlorination to kill remaining microbes",
      "Indoor residual insecticide spraying, combined with sleeping under insecticide-treated bed nets",
      "Prescribing routine penicillin to healthy residents, combined with avoiding pasteurised milk",
      "Covering mouths when sneezing, combined with taping Petri dishes partially during culturing",
    ],
    answerIndex: 0,
    explanation:
      "Cholera and typhoid spread via the faecal–oral route in sewage-contaminated water; filtering drinking water removes suspended particles and microbes, while chlorination kills remaining waterborne pathogens, alongside restoring sewage treatment. Students sometimes pick bed nets (vector control for malaria) or respiratory hygiene (droplet control), which target completely different transmission routes.",
    difficulty: "core",
    hints: [
      "Identify the transmission route for cholera and typhoid.",
      "Recall the two drinking-water purification steps taught in disease control.",
    ],
    strategy: "Match water purification (filtration and chlorination) directly to faecal–oral waterborne pathogens.",
    guideRef: "Controlling the Spread of Disease",
  },
  {
    id: "bio-disease-immunity-bm6-10",
    question:
      "Which pathway accurately traces the pathogen, its human host site, and its indirect transmission route for malaria?",
    options: [
      "Bacterium Anopheles in lung mucus -> expelled in droplets -> inhaled by a new host",
      "Virus Plasmodium in skin wounds -> transferred on fomites -> absorbed through intact epidermis",
      "Fungus Plasmodium in unpasteurised milk -> survives stomach acid -> enters intestinal wall",
      "Protoctist Plasmodium in red blood cells -> ingested by Anopheles mosquito -> injected into the next host",
    ],
    answerIndex: 3,
    explanation:
      "Malaria is caused by the protoctist Plasmodium (which lives inside human red blood cells); an Anopheles mosquito ingests Plasmodium during a blood meal from an infected person and later injects sporozoites into a new host. A common exam mistake is naming Anopheles as the pathogen or assigning Plasmodium to bacteria or viruses.",
    difficulty: "challenge",
    hints: [
      "Check three details in each option: pathogen group, organism name, and vector name.",
      "Where in the human body does Plasmodium live so that a blood-feeding mosquito picks it up?",
    ],
    strategy: "Verify every link in the chain: protoctist Plasmodium + red blood cells + Anopheles vector.",
    guideRef: "Pathogens and Transmissible Disease",
  },
  {
    id: "bio-disease-immunity-bm6-11",
    question:
      "Both hydrochloric acid in the stomach and lysozyme in tears act as chemical non-specific defences. Which statement accurately compares how they destroy pathogens?",
    options: [
      "Both operate strictly at pH 1–2 by converting soluble plasma fibrinogen into protective fibrin meshes",
      "Stomach acid digests only viral protein coats, whereas lysozyme directly triggers memory B-cell division",
      "Stomach acid denatures proteins at pH 1–2, whereas lysozyme is an enzyme breaking bacterial cell walls",
      "Stomach acid sweeps microbes upward with cilia, whereas lysozyme engulfs bacteria into phagosomes",
    ],
    answerIndex: 2,
    explanation:
      "Stomach hydrochloric acid creates an extreme pH of 1–2 that denatures proteins across a wide range of swallowed pathogens, whereas lysozyme is an antibacterial enzyme in tears, saliva, and nasal secretions that specifically digests bacterial cell walls. Students sometimes confuse the two mechanisms, wrongly thinking tears are strongly acidic like stomach juice.",
    difficulty: "challenge",
    hints: [
      "Compare the chemical nature of each defence: strong acid versus specific enzyme.",
      "Recall what molecular structure each one disrupts.",
    ],
    strategy: "Contrast broad acid denaturation (HCl, pH 1–2) with targeted enzymatic digestion (lysozyme on cell walls).",
    guideRef: "The Body's Non-Specific Defences",
  },
  {
    id: "bio-disease-immunity-bm6-12",
    question:
      "On the same day, a person eats lightly contaminated food, gets dusty bacteria blown into an eye, and grazes a knee on pavement. Which trio of non-specific defences acts directly at these three sites in order?",
    options: [
      "Airway cilia, keratinised epidermis, and helper T-lymphocytes",
      "Stomach hydrochloric acid, lysozyme in tears, and blood clotting forming a fibrin scab",
      "Sebaceous gland sebum, tracheal mucus, and antibody-secreting plasma cells",
      "Nose hairs, soluble fibrinogen in saliva, and long-lived memory B-cells",
    ],
    answerIndex: 1,
    explanation:
      "Swallowed food encounters stomach hydrochloric acid (pH 1–2), bacteria on the eye surface encounter lysozyme in tears, and a grazed knee is sealed by platelets and fibrin forming a blood clot and scab. Distractors mix in specific immune cells (helper T-cells, plasma cells, memory cells) that are not first-line non-specific barriers.",
    difficulty: "core",
    hints: [
      "Match each entry route in exact order: gut -> eye -> broken skin.",
      "Eliminate any option that includes specific lymphocytes rather than non-specific defences.",
    ],
    strategy: "Map each site of entry to its exact first-line barrier in sequence.",
    guideRef: "The Body's Non-Specific Defences",
  },
  {
    id: "bio-disease-immunity-bm6-13",
    question:
      "A blood test from a patient fighting a bacterial infection shows raised levels of both phagocytes and B-lymphocytes. Which statement accurately contrasts how these two types of white blood cell act?",
    options: [
      "Phagocytes secrete specific complementary antibodies, whereas B-lymphocytes engulf bacteria into vacuoles",
      "Both cell types require complementary antigen–antibody lock-and-key binding before taking any action",
      "Phagocytes destroy only viral particles, whereas B-lymphocytes digest only bacterial cell walls with lysozyme",
      "Phagocytes non-specifically engulf pathogens for lysosomal digestion, whereas B-lymphocytes mount an antigen-specific antibody response",
    ],
    answerIndex: 3,
    explanation:
      "Phagocytes act non-specifically by engulfing foreign particles into phagosomes and digesting them with lysosomal enzymes, whereas B-lymphocytes recognise complementary antigens and differentiate into plasma cells that secrete specific antibodies (plus memory cells). Swapping the roles of phagocytes and lymphocytes is one of the commonest IGCSE exam mistakes.",
    difficulty: "challenge",
    hints: [
      "Check which leucocyte performs engulfing/digestion and which produces antibodies.",
      "Check which one is non-specific and which one is antigen-specific.",
    ],
    strategy: "Anchor the contrast: phagocyte = non-specific engulfing; B-lymphocyte = specific antibodies.",
    guideRef: "The Immune Response: Phagocytosis and Lymphocytes",
  },
  {
    id: "bio-disease-immunity-bm6-14",
    question:
      "A rare genetic condition prevents a patient from producing functional B-lymphocytes, while their phagocytes, skin, and clotting system work normally. Which immune process will be directly impaired?",
    options: [
      "Clonal expansion into plasma cells, specific antibody secretion, and formation of antibody memory cells",
      "Non-specific engulfing of bacteria into phagosomes and digestion by lysosomal enzymes",
      "Conversion of soluble plasma fibrinogen into insoluble fibrin threads at skin cuts",
      "Rhythmic upward sweeping of pathogen-trapping mucus along the ciliated trachea",
    ],
    answerIndex: 0,
    explanation:
      "B-lymphocytes are responsible for recognising specific antigens, dividing by clonal expansion into antibody-secreting plasma cells, and generating long-lived memory B-cells; without B-cells, these specific humoral defences fail while non-specific phagocytosis, clotting, and airway cilia remain intact. Students sometimes wrongly think phagocytes cannot engulf bacteria at all without B-cells.",
    difficulty: "challenge",
    hints: [
      "Ask which defences depend directly on B-lymphocytes rather than phagocytes, platelets, or epithelial cells.",
      "Remember that phagocytosis, clotting, and mucociliary clearance are non-specific defences.",
    ],
    strategy: "Isolate the exact downstream outputs of B-lymphocytes: plasma cells, antibodies, and memory B-cells.",
    guideRef: "The Immune Response: Phagocytosis and Lymphocytes",
  },
  {
    id: "bio-disease-immunity-bm6-15",
    question:
      "A hospital has both a neonatal ward (newborns too young for measles vaccination) and an oncology ward (immunocompromised patients who cannot be vaccinated). Why does maintaining at least 95% measles vaccination in the wider community protect both wards?",
    options: [
      "Vaccinated visitors breathe out ready-made measles antibodies that immunise patients passively",
      "Too few susceptible hosts exist in the community to sustain transmission chains reaching the wards",
      "High vaccination turns the measles virus into a bacterium easily cured by hospital penicillin",
      "Community vaccination eliminates the mosquito vectors that normally carry measles indoors",
    ],
    answerIndex: 1,
    explanation:
      "At or above measles's ~95% herd immunity threshold, transmission chains die out because the virus rarely encounters susceptible hosts, indirectly shielding newborns and immunocompromised patients who cannot be vaccinated themselves. A common misconception is thinking vaccinated people physically transfer antibodies or vaccine particles to unvaccinated people around them.",
    difficulty: "challenge",
    hints: [
      "Can antibodies or vaccines pass through the air from a vaccinated visitor to a newborn?",
      "Focus on how herd immunity interrupts transmission chains across the wider community.",
    ],
    strategy: "Explain indirect protection via broken transmission chains, never via transfer of immunity between people.",
    guideRef: "Vaccination and Herd Immunity",
  },
  {
    id: "bio-disease-immunity-bm6-16",
    question:
      "At birth, a baby has high levels of maternal IgG antibodies in its bloodstream, and breast milk supplies additional IgA antibodies. Why do public-health programmes still vaccinate infants during their first year of life?",
    options: [
      "Maternal passive antibodies work only against superficial fungi and cannot bind any viral or bacterial antigens",
      "Routine infant vaccines permanently prevent the breakdown of maternal IgG antibodies inside the baby's blood",
      "Maternal passive antibodies fade within months with no memory cells, so vaccines build long-term active immunity",
      "Maternal antibodies suppress infant phagocytes and must be cleared out by injecting weakened live pathogens",
    ],
    answerIndex: 2,
    explanation:
      "Natural passive immunity from the placenta (IgG) and colostrum/breast milk (IgA) protects the newborn immediately while its immune system matures, but these borrowed antibodies are broken down over weeks to months and create no memory cells; vaccination is needed to establish long-lasting active immunity. Students sometimes assume maternal antibodies stay permanently in the child's blood.",
    difficulty: "challenge",
    hints: [
      "What type of immunity does a baby receive from the placenta and breast milk?",
      "How long does that immunity last, and does it produce memory cells?",
    ],
    strategy: "Contrast temporary natural passive protection at birth with durable artificial active immunity from vaccination.",
    guideRef: "Active and Passive Immunity",
  },
  {
    id: "bio-disease-immunity-bm6-17",
    question:
      "Under optimal conditions, a resistant mutant bacterium divides once every 20 minutes. Starting from a single resistant bacterium, how many resistant bacteria could be present after 2 hours (120 minutes) if all offspring survive?",
    options: [
      "64 bacteria",
      "12 bacteria",
      "32 bacteria",
      "128 bacteria",
    ],
    answerIndex: 0,
    explanation:
      "In 120 minutes, the number of 20-minute generations is 120 / 20 = 6 divisions. Because the population doubles each generation, 1 x 2^6 = 64 bacteria. Common traps include multiplying 2 x 6 = 12 (treating growth as linear instead of exponential) or miscounting generations as 5 (32) or 7 (128).",
    difficulty: "challenge",
    hints: [
      "First calculate how many 20-minute periods fit into 2 hours (120 minutes).",
      "Start with 1 and double it for each division: 1 -> 2 -> 4 -> 8 -> ...",
    ],
    strategy: "Find the number of generations n = total time / division time, then compute 2^n.",
    guideRef: "Antibiotics and Antibiotic Resistance",
  },
  {
    id: "bio-disease-immunity-bm6-18",
    question:
      "Over five years on a hospital ward where Antibiotic M is prescribed heavily, the proportion of bacterial infections resistant to Antibiotic M rises from 2% to 78%. Which explanation best accounts for this change?",
    options: [
      "Antibiotic M directly rewrote the DNA of 78% of bacteria so they could survive future drug exposure",
      "Patients' immune systems stopped making memory cells against bacterial infections after the first year",
      "Hospital ward temperatures near 25 °C converted harmless respiratory viruses into resistant bacteria",
      "Heavy Antibiotic M use killed susceptible bacteria, letting resistant mutants and plasmid carriers dominate",
    ],
    answerIndex: 3,
    explanation:
      "Heavy prescribing of Antibiotic M applied continuous selection pressure: susceptible bacteria were eliminated while pre-existing resistant mutants (and bacteria acquiring resistance genes on plasmids) survived, reproduced rapidly, and increased from 2% to 78% of infections. The classic misconception is claiming the antibiotic directly induced or rewrote bacterial DNA to cause resistance.",
    difficulty: "challenge",
    hints: [
      "Notice that 2% of infections were ALREADY resistant at the start of the five-year period.",
      "What happened to the 98% susceptible population whenever Antibiotic M was applied?",
    ],
    strategy: "Use baseline variation (2%) plus sustained selection pressure to explain the rise to 78%.",
    guideRef: "Antibiotics and Antibiotic Resistance",
  },
  {
    id: "bio-disease-immunity-bm6-19",
    question:
      "During a winter season with both influenza and hospital MRSA cases, health authorities combine soap handwashing, coughing into tissues, instrument sterilisation, patient isolation, and flu vaccination. Why is combining multiple measures more effective than relying on any single intervention?",
    options: [
      "Any single hygiene method causes influenza viruses to acquire antibiotic-resistance plasmids immediately",
      "Multiple measures simultaneously break different links across droplet, contact, fomite, and host-susceptibility pathways",
      "Offering flu vaccination eliminates MRSA bacteria from unsterilised surgical instruments automatically",
      "Combining measures allows hospitals to prescribe antibiotics safely for viral colds without resistance",
    ],
    answerIndex: 1,
    explanation:
      "Diseases spread through multiple transmission routes (respiratory droplets, direct contact, fomites) and rely on susceptible hosts; combining hygiene, sterilisation, isolation, and vaccination breaks several links in transmission chains at once, achieving far stronger control than any single measure alone. A common trap is assuming one intervention (such as flu vaccination) protects against unrelated bacterial pathogens like MRSA.",
    difficulty: "challenge",
    hints: [
      "Notice that influenza and MRSA spread in different ways and belong to different pathogen groups.",
      "How does breaking multiple links in transmission chains compare with breaking only one?",
    ],
    strategy: "Map each measure to its specific link in the transmission chain to see why combined strategies outperform single ones.",
    guideRef: "Controlling the Spread of Disease",
  },
  {
    id: "bio-disease-immunity-bm6-20",
    question:
      "Four patients visit a clinic: Patient 1 has tuberculosis (Mycobacterium tuberculosis), Patient 2 has influenza, Patient 3 has athlete's foot, and Patient 4 has malaria (Plasmodium). For which patient is an antibacterial antibiotic biologically appropriate?",
    options: [
      "Patients 1 and 2, because both tuberculosis and influenza spread via respiratory droplets",
      "Patients 1 and 4, because both Mycobacterium and Plasmodium are single-celled organisms",
      "Patient 1 only, because tuberculosis is bacterial whereas the other three are viral, fungal, or protoctist",
      "Patients 2 and 3, because viral coats and fungal walls share bacterial protein-synthesis targets",
    ],
    answerIndex: 2,
    explanation:
      "Antibiotics specifically target bacterial features (such as bacterial cell walls or bacterial protein synthesis), so they are appropriate for tuberculosis (caused by the bacterium Mycobacterium tuberculosis), but not for influenza (viral), athlete's foot (fungal), or malaria (caused by the eukaryotic protoctist Plasmodium). Students often fall for the trap of grouping diseases by transmission route (droplets) or unicellularity rather than checking whether the pathogen is a bacterium.",
    difficulty: "challenge",
    hints: [
      "Classify the pathogen group for each of the four diseases first.",
      "Antibiotics work specifically against bacteria — not viruses, fungi, or protoctists.",
    ],
    strategy: "Classify every pathogen before deciding whether an antibacterial antibiotic applies.",
    guideRef: "Pathogens and Transmissible Disease",
  },
];

const extraPapers: Paper<MCQ>[] = [
  {
    id: "bio-disease-immunity-bankmcq-5",
    title: "Question Bank — MCQ Paper 5",
    description:
      "Antibiotics, natural selection of antibiotic resistance, MRSA, plasmids, and aseptic microbiology technique.",
    questions: paper5Questions,
  },
  {
    id: "bio-disease-immunity-bankmcq-6",
    title: "Question Bank — MCQ Paper 6",
    description:
      "Synoptic challenge: herd immunity and inhibition-zone calculations, antibody graphs, experimental controls, and multi-step disease control applications.",
    questions: paper6Questions,
  },
];

export const extraMcq: ExtraMcqBundle = {
  p1Extra,
  p2Extra,
  p3Extra,
  p4Extra,
  extraPapers,
};
