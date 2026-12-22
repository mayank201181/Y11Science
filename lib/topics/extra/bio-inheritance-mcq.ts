import type { MCQ, Paper } from "../../types";
import type { ExtraMcqBundle } from "./merge";

const p1Extra: MCQ[] = [
  {
    id: "bio-inheritance-bm1-11",
    question:
      "What type of chemical bond holds complementary base pairs together across the two strands of a DNA double helix?",
    options: [
      "Hydrogen bonds",
      "Peptide bonds",
      "Ionic bonds",
      "Glycosidic bonds",
    ],
    answerIndex: 0,
    explanation:
      "Across a DNA double helix, complementary nitrogenous bases (A–T and C–G) are linked by hydrogen bonds, which are weak enough to unzip during transcription and replication. A common student trap is picking peptide bonds, which instead link amino acids together during translation at the ribosome.",
    difficulty: "warmup",
    hints: [
      "DNA must unwind and unzip easily along a gene during transcription.",
      "Peptide bonds belong to proteins, not to DNA base pairs.",
    ],
    strategy: "Match bond type to biological macromolecule",
    guideRef: "DNA Structure & Protein Synthesis: Transcription & Translation (Triple 3.16B–3.18B)",
  },
  {
    id: "bio-inheritance-bm1-12",
    question:
      "Human body cells contain 46 chromosomes arranged in 23 homologous pairs. Where do the two chromosomes in each homologous pair come from?",
    options: [
      "Both chromosomes are inherited from the mother before fertilisation",
      "One chromosome is duplicated by mitosis inside the egg cell alone",
      "Both chromosomes are assembled from mRNA templates at ribosomes",
      "One chromosome comes from the mother and one comes from the father",
    ],
    answerIndex: 3,
    explanation:
      "In a diploid human body cell (2n = 46), each of the 23 homologous pairs consists of one maternal chromosome from the egg and one paternal chromosome from the sperm. A frequent misconception is thinking a homologous pair is formed by copying one parent's chromosome; identical copies joined before division are sister chromatids, not maternal and paternal homologues.",
    difficulty: "warmup",
    hints: [
      "Think about how a diploid zygote is formed at fertilisation.",
      "Each gamete contributes one set of 23 chromosomes.",
    ],
    strategy: "Link diploid pairs to fertilisation",
    guideRef: "DNA, Genes and Chromosomes",
  },
  {
    id: "bio-inheritance-bm1-13",
    question:
      "Which combination of three components makes up a single DNA nucleotide?",
    options: [
      "Ribose sugar, a phosphate group, and a nitrogenous base",
      "Deoxyribose sugar, an amino acid, and a nitrogenous base",
      "Deoxyribose sugar, a phosphate group, and a nitrogenous base",
      "Ribose sugar, a phosphate group, and a specific amino acid",
    ],
    answerIndex: 2,
    explanation:
      "Each DNA nucleotide consists of deoxyribose sugar, a phosphate group, and one of four nitrogenous bases (A, T, C, or G). Students often confuse DNA with RNA by selecting ribose sugar, or mix up nucleotides with proteins by including an amino acid.",
    difficulty: "core",
    hints: [
      "Look at the full name of DNA: deoxyribonucleic acid.",
      "Nucleotides contain a sugar, a phosphate group, and a base — never an amino acid.",
    ],
    strategy: "Decode the chemical name of DNA",
    guideRef: "DNA Structure & Protein Synthesis: Transcription & Translation (Triple 3.16B–3.18B)",
  },
  {
    id: "bio-inheritance-bm1-14",
    question:
      "How does the molecular structure of RNA differ from that of DNA?",
    options: [
      "RNA is single-stranded, contains ribose sugar, and has uracil instead of thymine",
      "RNA is double-stranded, contains ribose sugar, and has uracil instead of cytosine",
      "RNA is single-stranded, contains deoxyribose sugar, and has thymine instead of adenine",
      "RNA is double-stranded, contains deoxyribose sugar, and has guanine instead of thymine",
    ],
    answerIndex: 0,
    explanation:
      "RNA (ribonucleic acid) is single-stranded, built with ribose sugar instead of deoxyribose, and replaces thymine (T) with uracil (U) so adenine pairs with uracil during transcription. A common trap is remembering uracil correctly while forgetting that RNA is single-stranded or thinking uracil replaces cytosine.",
    difficulty: "core",
    hints: [
      "Check three structural differences: number of strands, sugar type, and one base swap.",
      "In RNA, which base takes the place of thymine (T)?",
    ],
    strategy: "Compare DNA and RNA across three structural features",
    guideRef: "DNA Structure & Protein Synthesis: Transcription & Translation (Triple 3.16B–3.18B)",
  },
  {
    id: "bio-inheritance-bm1-15",
    question:
      "Chromosomes located inside the nucleus of a human cell consist of long DNA molecules wound around which type of substance?",
    options: [
      "Cellulose",
      "Glycogen",
      "Triglycerides",
      "Proteins",
    ],
    answerIndex: 3,
    explanation:
      "Chromosomes are thread-like structures in the nucleus made of DNA tightly wound around proteins so the long molecule can pack neatly into the nucleus. A common misconception is selecting cellulose (which forms plant cell walls) or glycogen (an animal storage carbohydrate).",
    difficulty: "core",
    hints: [
      "Exclude plant cell wall materials and energy storage molecules.",
      "Recall what macromolecule helps coil and organise nuclear DNA.",
    ],
    strategy: "Eliminate unrelated structural and storage molecules",
    guideRef: "DNA, Genes and Chromosomes",
  },
  {
    id: "bio-inheritance-bm1-16",
    question:
      "In a double-stranded sample of DNA extracted from a mammal, 22% of all the bases are cytosine (C). What percentage of the bases in this DNA sample are adenine (A)?",
    options: [
      "22%",
      "28%",
      "44%",
      "56%",
    ],
    answerIndex: 1,
    explanation:
      "Because C always pairs with G, guanine also makes up 22%, so C + G = 44%. The remaining 56% must be split equally between complementary A and T bases, giving 56% ÷ 2 = 28% adenine. A classic trap is stopping at 56% (the combined percentage of A and T) without dividing by two.",
    difficulty: "core",
    hints: [
      "Use complementary base pairing: %C equals %G, and %A equals %T.",
      "Find the combined percentage of C and G first, then subtract from 100%.",
      "Remember to divide the remaining percentage equally between A and T.",
    ],
    strategy: "Apply Chargaff's base-pairing balance (%C = %G, %A = %T)",
    guideRef: "DNA, Genes and Chromosomes",
  },
  {
    id: "bio-inheritance-bm1-17",
    question:
      "During transcription in the nucleus, which enzyme joins free RNA nucleotides together along the exposed DNA template strand to form an mRNA molecule?",
    options: [
      "DNA ligase",
      "Restriction enzyme",
      "RNA polymerase",
      "Digestive protease",
    ],
    answerIndex: 2,
    explanation:
      "RNA polymerase catalyses the joining of complementary RNA nucleotides into a single-stranded mRNA copy of a gene during transcription. Students often confuse RNA polymerase with DNA ligase, which is used in genetic engineering to join a foreign gene into a cut bacterial plasmid.",
    difficulty: "core",
    hints: [
      "Think about which nucleic acid polymer is being constructed during transcription.",
      "Restriction enzymes and DNA ligase belong to genetic modification rather than transcription.",
    ],
    strategy: "Match enzyme name to the polymer it builds",
    guideRef: "DNA Structure & Protein Synthesis: Transcription & Translation (Triple 3.16B–3.18B)",
  },
  {
    id: "bio-inheritance-bm1-18",
    question:
      "A coding section of an mRNA molecule contains 270 nucleotide bases (excluding any stop codon). How many amino acids will be assembled into the resulting polypeptide chain during translation?",
    options: [
      "90 amino acids",
      "135 amino acids",
      "270 amino acids",
      "810 amino acids",
    ],
    answerIndex: 0,
    explanation:
      "Ribosomes read mRNA in three-base triplets called codons, with each codon specifying one amino acid, so 270 ÷ 3 = 90 amino acids. A frequent calculation trap is multiplying by 3 (giving 810) instead of dividing, or dividing by 2 (giving 135) by mistakenly thinking of a double-stranded molecule.",
    difficulty: "challenge",
    hints: [
      "How many mRNA bases make up a single codon?",
      "Each codon codes for one amino acid, so divide the total number of bases by 3.",
    ],
    strategy: "Convert mRNA bases to amino acids using 3 bases = 1 codon = 1 amino acid",
    guideRef: "DNA Structure & Protein Synthesis: Transcription & Translation (Triple 3.16B–3.18B)",
  },
  {
    id: "bio-inheritance-bm1-19",
    question:
      "Once transcription of a gene is completed inside the nucleus, how does the newly formed mRNA strand reach a ribosome in the cytoplasm?",
    options: [
      "It is carried out of the nucleus by a bacterial plasmid vector",
      "It leaves the nucleus by passing through a nuclear pore",
      "It stays inside the nucleus while ribosomes move in through chromosomes",
      "It is cut into single nucleotides by restriction enzymes before diffusing out",
    ],
    answerIndex: 1,
    explanation:
      "Because mRNA is a relatively small single-stranded molecule, it detaches from the DNA template and exits the nucleus through a nuclear pore into the cytoplasm to bind to a ribosome. A common misconception is thinking DNA itself leaves the nucleus or that mRNA must be broken into free nucleotides to cross the nuclear envelope.",
    difficulty: "core",
    hints: [
      "DNA is too large to leave the nucleus, so mRNA acts as the mobile copy.",
      "What openings in the nuclear membrane allow mRNA to exit into the cytoplasm?",
    ],
    strategy: "Trace the path of mRNA from nucleus to ribosome",
    guideRef: "DNA Structure & Protein Synthesis: Transcription & Translation (Triple 3.16B–3.18B)",
  },
  {
    id: "bio-inheritance-bm1-20",
    question:
      "During translation at a ribosome, an mRNA codon has the base sequence GCU. What is the complementary anticodon sequence on the tRNA molecule that binds to this codon?",
    options: [
      "GCU",
      "CGT",
      "GCA",
      "CGA",
    ],
    answerIndex: 3,
    explanation:
      "Using RNA complementary base-pairing rules (G pairs with C, C pairs with G, and U pairs with A), the mRNA codon GCU pairs with the tRNA anticodon CGA. A classic exam trap is writing CGT — which wrongly puts thymine (T) in place of adenine (A): tRNA is RNA and never contains thymine.",
    difficulty: "challenge",
    hints: [
      "Apply complementary pairing to each base in G-C-U.",
      "Remember that both mRNA and tRNA are RNA molecules, so thymine (T) cannot appear.",
    ],
    strategy: "Pair mRNA codon to tRNA anticodon using A↔U and C↔G",
    guideRef: "DNA Structure & Protein Synthesis: Transcription & Translation (Triple 3.16B–3.18B)",
  },
];

const p2Extra: MCQ[] = [
  {
    id: "bio-inheritance-bm2-11",
    question:
      "Which biological process relies exclusively on mitosis rather than meiosis?",
    options: [
      "Formation of haploid pollen grains inside the anthers of a flower",
      "Production of genetically varied egg cells inside human ovaries",
      "Generation of sperm cells with 23 chromosomes inside human testes",
      "Asexual reproduction when a new plant grows from a stem cutting",
    ],
    answerIndex: 3,
    explanation:
      "Mitosis produces genetically identical diploid cells and is used for growth, tissue repair, and asexual reproduction such as growing a new plant from a cutting. A common trap is picking pollen formation, forgetting that pollen grains carry male plant gametes and are therefore produced by meiosis.",
    difficulty: "warmup",
    hints: [
      "Separate gamete-forming processes from cloning and growth processes.",
      "Which process creates genetically identical offspring from a single parent?",
    ],
    strategy: "Distinguish sexual gamete formation (meiosis) from asexual copying (mitosis)",
    guideRef: "Mitosis and Meiosis",
  },
  {
    id: "bio-inheritance-bm2-12",
    question:
      "Before a diploid parent cell divides by mitosis, what essential step must happen to its DNA so that both daughter cells remain diploid?",
    options: [
      "The cell duplicates all of its DNA molecules before dividing once",
      "Homologous chromosomes exchange segments to double the allele count",
      "The cell destroys one copy of each homologous pair before division",
      "Nuclear DNA is converted into single-stranded mRNA templates",
    ],
    answerIndex: 0,
    explanation:
      "Before mitosis begins, the cell duplicates all of its DNA so that when it divides once, each of the two daughter cells receives an exact, complete diploid set of chromosomes. Students often confuse pre-mitotic DNA duplication with crossing over, which only occurs during meiosis I and creates variation rather than doubling DNA.",
    difficulty: "warmup",
    hints: [
      "If a cell with 46 chromosomes splits into two cells with 46 chromosomes each, what must happen first?",
      "Think about copying the genetic material before division.",
    ],
    strategy: "Track chromosome copy number before and after a single division",
    guideRef: "Mitosis and Meiosis",
  },
  {
    id: "bio-inheritance-bm2-13",
    question:
      "Why is it essential that human gametes are haploid (n = 23) rather than diploid (2n = 46)?",
    options: [
      "So that fertilised eggs can divide faster by meiosis during embryo growth",
      "Because haploid cells carry two copies of every allele to mask mutations",
      "So that fertilisation restores the normal diploid number of 46 chromosomes",
      "Because 46 chromosomes cannot fit inside a cell once crossing over occurs",
    ],
    answerIndex: 2,
    explanation:
      "Halving the chromosome number to n = 23 in gametes ensures that when a sperm and egg fuse at fertilisation, the zygote returns to the normal diploid number (2n = 46) instead of doubling every generation. A frequent trap is claiming embryos grow by meiosis — embryo growth after fertilisation occurs by mitosis.",
    difficulty: "core",
    hints: [
      "What would happen to the human chromosome number after fertilisation if gametes had 46 chromosomes each?",
      "Fertilisation joins two gametes together: n + n = 2n.",
    ],
    strategy: "Connect reduction division in meiosis to fertilisation",
    guideRef: "Mitosis and Meiosis",
  },
  {
    id: "bio-inheritance-bm2-14",
    question:
      "Extension (beyond 4BI1): Meiosis consists of two consecutive divisions (meiosis I and meiosis II). Which structures are separated during each division?",
    options: [
      "Sister chromatids separate in meiosis I, then homologous pairs separate in meiosis II",
      "Homologous pairs separate in meiosis I, then sister chromatids separate in meiosis II",
      "DNA double helices unzip in meiosis I, then single nucleotides separate in meiosis II",
      "Maternal chromosomes divide in meiosis I, then paternal chromosomes divide in meiosis II",
    ],
    answerIndex: 1,
    explanation:
      "During meiosis I, homologous chromosome pairs are separated into two cells (halving the chromosome set); during meiosis II, sister chromatids are pulled apart to yield four haploid gametes. Students frequently invert the two stages and wrongly place sister-chromatid separation first.",
    difficulty: "core",
    hints: [
      "Meiosis I is the reduction step that splits maternal and paternal partners.",
      "Meiosis II resembles mitosis because it separates identical halves of each chromosome.",
    ],
    strategy: "Order the two separation steps: homologous pairs first, sister chromatids second",
    guideRef: "Mitosis and Meiosis",
  },
  {
    id: "bio-inheritance-bm2-15",
    question:
      "Extension (beyond 4BI1): Down's syndrome is a chromosomal mutation in which an individual's body cells contain three copies of chromosome 21 instead of two. How does this condition usually arise?",
    options: [
      "A single base is replaced inside the haemoglobin gene during transcription",
      "Ionising UV radiation mutates adult skin cells many years after birth",
      "Two diploid body cells fuse accidentally during tissue repair by mitosis",
      "Chromosomes fail to separate properly during meiosis when gametes form",
    ],
    answerIndex: 3,
    explanation:
      "Down's syndrome usually arises when chromosome 21 fails to separate properly during meiosis, producing a gamete with two copies of chromosome 21 that gives three copies after fertilisation. A common misconception is confusing this whole-chromosome mutation with a single-gene point mutation such as sickle-cell anaemia.",
    difficulty: "core",
    hints: [
      "Does Down's syndrome involve one altered base or an entire extra chromosome?",
      "Which cell division normally ensures each gamete receives only one chromosome from each pair?",
    ],
    strategy: "Distinguish chromosomal mutation during meiosis from gene mutation",
    guideRef: "Variation, Mutation and Sources of Genetic Difference",
  },
  {
    id: "bio-inheritance-bm2-16",
    question:
      "Which human characteristic is an example of continuous variation controlled by many genes and also influenced by the environment?",
    options: [
      "Adult height measured in centimetres",
      "ABO blood group classification",
      "Ability to roll the tongue",
      "Having sickle-cell disease",
    ],
    answerIndex: 0,
    explanation:
      "Adult height shows a smooth, unbroken range of values with no distinct categories, because it is polygenic (controlled by many genes) and influenced by environmental factors such as nutrition. A common error is confusing height with traits like blood group or tongue rolling, which fall into separate categories (discontinuous variation).",
    difficulty: "warmup",
    hints: [
      "Continuous variation can take any measurement value along a smooth scale.",
      "Which trait is clearly affected by childhood nutrition as well as inherited alleles?",
    ],
    strategy: "Separate measurable smooth scales (continuous) from fixed categories (discontinuous)",
    guideRef: "Variation, Mutation and Sources of Genetic Difference",
  },
  {
    id: "bio-inheritance-bm2-17",
    question:
      "A student measures the foot length of 500 teenagers in a school and plots the frequency distribution. What shape of graph is expected, and why?",
    options: [
      "Separate bars with clear gaps, because foot length is controlled by one recessive allele",
      "A smooth bell-shaped curve, because foot length is polygenic and affected by environment",
      "Two isolated peaks with no middle values, because foot length is controlled only by sex",
      "A flat horizontal line, because every individual inherits identical growth alleles",
    ],
    answerIndex: 1,
    explanation:
      "Foot length is a classic continuous characteristic controlled by many genes together with environmental factors, so a large sample forms a bell-shaped normal distribution curve with most people near the mean. Students often mix up the graph types and wrongly pick separate bars, which represent discontinuous variation such as blood group.",
    difficulty: "core",
    hints: [
      "Decide first whether foot length is continuous or discontinuous variation.",
      "Recall which graph shape — bell curve or separate bars — corresponds to continuous data.",
    ],
    strategy: "Link variation type to its characteristic graph shape",
    guideRef: "Variation, Mutation and Sources of Genetic Difference",
  },
  {
    id: "bio-inheritance-bm2-18",
    question:
      "Identical twins share the exact same genotype, yet at age 22 one twin has a body mass of 60 kg and the other has a body mass of 73 kg. What does this observation best demonstrate?",
    options: [
      "Body mass is a discontinuous trait controlled strictly by one dominant gene",
      "Identical twins inherit different chromosome numbers from their parents",
      "Somatic mutations automatically rewrite every gene in one twin's body",
      "Environmental factors such as diet and training can create phenotypic variation",
    ],
    answerIndex: 3,
    explanation:
      "Because identical twins have identical alleles, any difference in a trait such as body mass must come from environmental factors like nutrition, training, or illness rather than inherited genetic differences. A common trap is assuming all visible differences between people must reflect different genotypes.",
    difficulty: "core",
    hints: [
      "What is held completely constant between identical twins?",
      "If their genes are the same, what other major cause of variation explains the difference?",
    ],
    strategy: "Control for genetics (identical twins) to isolate environmental variation",
    guideRef: "Variation, Mutation and Sources of Genetic Difference",
  },
  {
    id: "bio-inheritance-bm2-19",
    question:
      "Why are mutagens such as ultraviolet (UV) radiation and tar in tobacco smoke also classified as carcinogens?",
    options: [
      "They force body cells to switch from mitosis to meiosis during tissue repair",
      "They destroy all tRNA molecules so cells can never synthesise enzymes",
      "They can mutate genes controlling cell division, causing uncontrolled division and cancer",
      "They convert recessive alleles into dominant alleles exclusively inside gametes",
    ],
    answerIndex: 2,
    explanation:
      "Mutagens increase the rate of DNA mutations; when mutations occur in body-cell genes that regulate cell division, cells can divide uncontrollably to form cancer, making those mutagens carcinogens. A frequent trap is linking carcinogens to meiosis or gamete mutations, whereas cancer arises from uncontrolled mitosis in body cells.",
    difficulty: "core",
    hints: [
      "What is the biological definition of cancer in terms of cell division?",
      "Connect increased mutation rate in body cells to loss of control over cell division.",
    ],
    strategy: "Link mutagen → mutation in cell-division genes → uncontrolled division (cancer)",
    guideRef: "Variation, Mutation and Sources of Genetic Difference",
  },
  {
    id: "bio-inheritance-bm2-20",
    question:
      "A random single-base substitution happens in a human DNA molecule, yet the organism's phenotype is completely unaffected. Which statement gives a valid biological explanation?",
    options: [
      "The mutation was in non-coding DNA, or the changed codon still codes for the same amino acid",
      "The ribosome detected the error and replaced the mutated DNA strand inside the nucleus",
      "A single-base substitution in a gene is always too small to ever alter a protein's shape",
      "The cell shifted the altered base into a recessive allele that immediately left the nucleus",
    ],
    answerIndex: 0,
    explanation:
      "Most DNA mutations have no phenotypic effect because they happen in non-coding DNA, or they produce a silent codon change that still codes for the exact same amino acid. A common misconception is claiming a single-base change can never affect phenotype — sickle-cell anaemia proves that a single base swap in a coding region can dramatically change a protein.",
    difficulty: "challenge",
    hints: [
      "Not all regions of a chromosome code for proteins.",
      "Can two slightly different three-base codons code for the same amino acid?",
    ],
    strategy: "Recall why most DNA mutations are phenotypically neutral",
    guideRef: "DNA Structure & Protein Synthesis: Transcription & Translation (Triple 3.16B–3.18B)",
  },
];

const p3Extra: MCQ[] = [
  {
    id: "bio-inheritance-bm3-11",
    question:
      "Under what genetic condition is a recessive allele expressed in an organism's phenotype?",
    options: [
      "Whenever a single copy is inherited on either homologous chromosome",
      "Whenever the individual is heterozygous and carries one dominant allele",
      "Only when two copies of the recessive allele are present in the genotype",
      "Only inside haploid gametes before fertilisation produces a diploid cell",
    ],
    answerIndex: 2,
    explanation:
      "A recessive allele is masked by a dominant allele in heterozygotes, so it is expressed in the phenotype only in a homozygous recessive individual carrying two copies (e.g. tt). Students often confuse recessive with rare, or wrongly assume one copy can be partially expressed in simple dominant-recessive inheritance.",
    difficulty: "warmup",
    hints: [
      "What happens to a recessive allele when a dominant allele is also present?",
      "Think about the genotype required to show the recessive characteristic.",
    ],
    strategy: "Apply the exact definition of dominant vs recessive alleles",
    guideRef: "Monohybrid Crosses and Punnett Squares",
  },
  {
    id: "bio-inheritance-bm3-12",
    question:
      "In pea plants, round seeds (R) are dominant over wrinkled seeds (r). A homozygous round plant (RR) is crossed with a heterozygous round plant (Rr). What percentage of the offspring are expected to have the heterozygous genotype (Rr)?",
    options: [
      "50%",
      "25%",
      "75%",
      "100%",
    ],
    answerIndex: 0,
    explanation:
      "Crossing RR × Rr produces gametes R and R from one parent and R and r from the other, giving offspring genotypes RR, RR, Rr, and Rr — so 2 out of 4 (50%) are heterozygous (Rr). A classic exam trap is answering 100%, which is the percentage showing the round *phenotype*, not the heterozygous *genotype*.",
    difficulty: "warmup",
    hints: [
      "Read carefully: the question asks for the heterozygous *genotype* (Rr), not the round phenotype.",
      "Complete the 2×2 Punnett square for RR × Rr and count the Rr squares.",
    ],
    strategy: "Check whether the question asks for genotype or phenotype percentage",
    guideRef: "Monohybrid Crosses and Punnett Squares",
  },
  {
    id: "bio-inheritance-bm3-13",
    question:
      "Two pea plants that both have round seeds are crossed, producing 120 seeds in total: 89 are round and 31 are wrinkled. What are the most likely genotypes of the two parent plants?",
    options: [
      "RR × RR (two homozygous round parents)",
      "RR × Rr (homozygous × heterozygous round)",
      "Rr × rr (heterozygous round × wrinkled)",
      "Rr × Rr (two heterozygous round parents)",
    ],
    answerIndex: 3,
    explanation:
      "The observed offspring ratio is 89 : 31, which simplifies to approximately 3 round : 1 wrinkled — the classic phenotype ratio of a heterozygous × heterozygous cross (Rr × Rr). A common trap is choosing Rr × rr, which would require one parent to have wrinkled seeds and would yield a 1 : 1 ratio.",
    difficulty: "core",
    hints: [
      "Divide both offspring numbers by the smaller number (31) to find the approximate ratio.",
      "Both parents show the dominant round phenotype, yet wrinkled (rr) offspring appeared.",
    ],
    strategy: "Simplify empirical counts to recognise standard Punnett ratios (3:1 vs 1:1)",
    guideRef: "Monohybrid Crosses and Punnett Squares",
  },
  {
    id: "bio-inheritance-bm3-14",
    question:
      "A farmer crosses two heterozygous horned sheep (Hh × Hh, where H = horned and h = hornless). Why might a small group of 4 lambs NOT show an exact 3 horned : 1 hornless ratio?",
    options: [
      "Meiosis produces twice as many dominant H gametes as recessive h gametes",
      "Fertilisation is random, so Punnett square ratios are probabilities best seen in large samples",
      "Dominant alleles weaken after the first two lambs are born in a breeding season",
      "Environmental diet regularly switches H alleles into h alleles during embryo growth",
    ],
    answerIndex: 1,
    explanation:
      "A Punnett square predicts theoretical probabilities for each independent fertilisation event, so small sample sizes often deviate from 3 : 1 purely by chance, just like tossing a coin four times. Students often mistakenly think meiosis biases gamete numbers or that prior births alter the probability for later offspring.",
    difficulty: "core",
    hints: [
      "If you flip a fair coin 4 times, do you always get exactly 2 heads and 2 tails?",
      "Connect random gamete fusion to sample size.",
    ],
    strategy: "Interpret Punnett square ratios as statistical probabilities",
    guideRef: "Monohybrid Crosses and Punnett Squares",
  },
  {
    id: "bio-inheritance-bm3-15",
    question:
      "In a standard family pedigree chart, what do a shaded square and an unshaded circle joined by a single horizontal line represent?",
    options: [
      "An affected male and an unaffected female who are a couple",
      "An affected female and an unaffected male who are a couple",
      "An affected male and an unaffected female who are siblings",
      "Two unaffected parents who are both homozygous recessive",
    ],
    answerIndex: 0,
    explanation:
      "In pedigree notation, squares represent males, circles represent females, shading indicates an affected individual, and a direct horizontal line connects a breeding couple (while a vertical line drops to their children). A common error is swapping the shapes for males and females or confusing a horizontal couple line with a sibling bracket.",
    difficulty: "warmup",
    hints: [
      "Recall the standard symbols: squares = males, circles = females, shaded = affected.",
      "A horizontal line joining two individuals shows a couple.",
    ],
    strategy: "Decode pedigree symbols systematically (shape, shading, line)",
    guideRef: "Codominance, Blood Groups and Sex Determination",
  },
  {
    id: "bio-inheritance-bm3-16",
    question:
      "A family pedigree shows a rare genetic condition appearing in every single generation, passed equally from affected fathers and mothers to both sons and daughters, with no unaffected parents ever having an affected child. Which pattern of inheritance does this most strongly suggest?",
    options: [
      "Autosomal recessive",
      "X-linked recessive",
      "Environmental continuous variation",
      "Autosomal dominant",
    ],
    answerIndex: 3,
    explanation:
      "When a condition appears in every generation, affects males and females equally, and never skips generations via unaffected carrier parents, it strongly points to an autosomal dominant allele. A frequent mistake is selecting autosomal recessive, which typically skips generations and produces affected children from two unaffected carrier parents.",
    difficulty: "core",
    hints: [
      "Can an unaffected person be a silent carrier of a dominant condition?",
      "Notice two clues: the condition appears in every generation AND affects both sexes equally.",
    ],
    strategy: "Use pedigree hallmarks to distinguish dominant, recessive, and X-linked traits",
    guideRef: "Codominance, Blood Groups and Sex Determination",
  },
  {
    id: "bio-inheritance-bm3-17",
    question:
      "In tomato plants, purple stem (P) is dominant over green stem (p). A gardener carries out a test cross between a purple-stemmed plant and a green-stemmed plant (pp), obtaining 24 purple-stemmed and 26 green-stemmed seedlings. What does this prove about the tested purple-stemmed plant?",
    options: [
      "It is homozygous dominant (PP), because almost half the seedlings have purple stems",
      "It is homozygous recessive (pp), because green-stemmed seedlings appeared in the cross",
      "It is heterozygous (Pp), because a homozygous dominant parent could not pass on a p allele",
      "Its genotype cannot be deduced, because the seedlings are not an exact 25 : 25 split",
    ],
    answerIndex: 2,
    explanation:
      "If the purple-stemmed parent were homozygous (PP), every seedling would inherit P and be purple; because green-stemmed (pp) seedlings appeared in roughly a 1 : 1 ratio, the purple-stemmed parent must carry a recessive p allele and be heterozygous (Pp). A common trap is rejecting the deduction because 24 : 26 is not an exact 25 : 25 split, ignoring normal random variation.",
    difficulty: "core",
    hints: [
      "A green-stemmed seedling has genotype pp, so it must get one p allele from each parent.",
      "Compare the expected test-cross results of PP × pp versus Pp × pp.",
    ],
    strategy: "Use recessive offspring in a test cross to prove heterozygosity",
    guideRef: "Monohybrid Crosses and Punnett Squares",
  },
  {
    id: "bio-inheritance-bm3-18",
    question:
      "Cystic fibrosis is caused by a recessive allele (c), while the normal allele (C) is dominant. Two carrier parents (Cc × Cc) have a child who is known NOT to have cystic fibrosis. What is the probability that this unaffected child is a carrier (Cc)?",
    options: [
      "1/4 (25%)",
      "2/3 (67%)",
      "1/2 (50%)",
      "3/4 (75%)",
    ],
    answerIndex: 1,
    explanation:
      "The cross Cc × Cc produces four equally likely genotypes: CC, Cc, Cc, and cc. Because we already know the child is unaffected, cc is ruled out, leaving three equally likely outcomes (CC, Cc, Cc) of which 2 are carriers — so the probability is 2/3 (67%). A classic trap is choosing 1/2 (50%) without excluding the cc square.",
    difficulty: "challenge",
    hints: [
      "Draw the Punnett square for Cc × Cc: you get CC, Cc, Cc, and cc.",
      "Since the child does NOT have cystic fibrosis, cross out the cc square.",
      "Out of the remaining 3 possible squares, how many are heterozygous carriers (Cc)?",
    ],
    strategy: "Apply conditional probability by removing ruled-out Punnett squares",
    guideRef: "Monohybrid Crosses and Punnett Squares",
  },
  {
    id: "bio-inheritance-bm3-19",
    question:
      "In mice, grey fur (G) is dominant over white fur (g). Two heterozygous grey mice (Gg × Gg) produce two pups in succession. What is the probability that BOTH pups have white fur?",
    options: [
      "1/16",
      "1/8",
      "1/4",
      "1/2",
    ],
    answerIndex: 0,
    explanation:
      "From Gg × Gg, each pup independently has a 1/4 chance of inheriting gg (white fur). For two independent births to both be white, multiply the probabilities: 1/4 × 1/4 = 1/16. A common mistake is adding 1/4 + 1/4 to get 1/2, or halving 1/4 to get 1/8.",
    difficulty: "challenge",
    hints: [
      "First find the probability that a single pup from Gg × Gg has white fur (gg).",
      "Each fertilisation is independent: multiply the probability for pup 1 by the probability for pup 2.",
    ],
    strategy: "Multiply probabilities for independent consecutive events (AND rule)",
    guideRef: "Monohybrid Crosses and Punnett Squares",
  },
  {
    id: "bio-inheritance-bm3-20",
    question:
      "In rabbits, short fur (S) is dominant over long fur (s). A breeder crosses two short-furred rabbits and obtains a litter containing both short-furred and long-furred kits. If the breeder now crosses one of the long-furred kits with one of the original parents, what percentage of the new offspring are expected to have long fur?",
    options: [
      "0%",
      "25%",
      "75%",
      "50%",
    ],
    answerIndex: 3,
    explanation:
      "Because two short-furred parents produced long-furred (ss) kits, both original parents must be heterozygous (Ss). Crossing a long-furred kit (ss) with one original parent (Ss) is a test cross (Ss × ss), yielding 50% Ss (short fur) and 50% ss (long fur). Students often mistakenly answer 25% by repeating the original Ss × Ss cross instead of crossing ss with Ss.",
    difficulty: "challenge",
    hints: [
      "Work backwards first: if two short-furred parents have a long-furred (ss) baby, what must both parents' genotypes be?",
      "Now write the second cross: long-furred kit (ss) × original parent (Ss).",
      "Complete the Punnett square for Ss × ss and find the proportion of ss offspring.",
    ],
    strategy: "Deduce parent genotypes first, then run the second-generation cross",
    guideRef: "Monohybrid Crosses and Punnett Squares",
  },
];

const p4Extra: MCQ[] = [
  {
    id: "bio-inheritance-bm4-11",
    question:
      "Why does the father, rather than the mother, determine the biological sex of a human child at fertilisation?",
    options: [
      "A mother puts an X into every egg, whereas a father puts an X into half his sperm and a Y into the other half",
      "A father carries two Y chromosomes in every sperm, whereas a mother carries only recessive alleles",
      "A mother's eggs contain both X and Y chromosomes, while the father's sperm deletes one at fertilisation",
      "Only the father's gametes undergo meiosis, whereas the mother's egg cells are formed by mitosis",
    ],
    answerIndex: 0,
    explanation:
      "Females have sex chromosomes XX so every egg carries an X chromosome, while males are XY so half their sperm carry X and half carry Y; thus whether the fertilising sperm carries X or Y determines whether the baby is XX (female) or XY (male). A common misconception is thinking a father has YY chromosomes or that an egg can contribute a Y chromosome.",
    difficulty: "warmup",
    hints: [
      "Compare the sex chromosomes of a mother (XX) and a father (XY).",
      "Which parent can produce two different kinds of sex-chromosome gametes?",
    ],
    strategy: "Track X and Y chromosomes from parental meiosis to fertilisation",
    guideRef: "Codominance, Blood Groups and Sex Determination",
  },
  {
    id: "bio-inheritance-bm4-12",
    question:
      "A couple already have three daughters and are expecting a fourth baby. What is the probability that their fourth baby will be a boy?",
    options: [
      "Greater than 50%, because earlier female births used up most of the father's X sperm",
      "Less than 50%, because having three daughters shows the father produces fewer Y sperm",
      "100%, because the 1:1 human sex ratio requires the fourth child to balance the family",
      "50%, because each fertilisation is an independent event with a 1:1 chance of X or Y sperm",
    ],
    answerIndex: 3,
    explanation:
      "Every fertilisation is an independent event in which the mother provides an X chromosome and the father has an equal 50% chance of fertilising the egg with an X-bearing or Y-bearing sperm. A very common misconception (the gambler's fallacy) is thinking past daughters make a boy 'due' next or make another girl more likely.",
    difficulty: "warmup",
    hints: [
      "Does a sperm cell 'remember' the sex of previous babies born to the couple?",
      "Treat each fertilisation like an independent fair coin toss.",
    ],
    strategy: "Avoid the gambler's fallacy: every fertilisation resets to 50:50",
    guideRef: "Codominance, Blood Groups and Sex Determination",
  },
  {
    id: "bio-inheritance-bm4-13",
    question:
      "Sickle-cell anaemia involves the codominant alleles Hb^A (normal haemoglobin) and Hb^S (sickle haemoglobin). Which statement correctly describes a heterozygous individual (Hb^A Hb^S)?",
    options: [
      "They have severe sickle-cell anaemia because Hb^S completely masks Hb^A",
      "They have sickle-cell trait and produce both normal and abnormal haemoglobin",
      "They produce only normal haemoglobin because Hb^A is completely dominant",
      "They produce no haemoglobin at all because the two alleles cancel out",
    ],
    answerIndex: 1,
    explanation:
      "Because Hb^A and Hb^S are codominant, both alleles are expressed in a heterozygote (Hb^A Hb^S), giving sickle-cell trait in which red blood cells contain both normal and abnormal haemoglobin. A frequent student error is treating Hb^A as completely dominant over Hb^S and claiming heterozygotes make only normal haemoglobin.",
    difficulty: "core",
    hints: [
      "Recall what codominance means for the expression of two different alleles in a heterozygote.",
      "Neither Hb^A nor Hb^S completely masks the other.",
    ],
    strategy: "Apply codominance: both alleles appear in the heterozygous phenotype",
    guideRef: "Codominance, Blood Groups and Sex Determination",
  },
  {
    id: "bio-inheritance-bm4-14",
    question:
      "Extension (beyond 4BI1): Why are X-linked recessive conditions such as haemophilia and red-green colour blindness far more common in males than in females?",
    options: [
      "Males inherit their X chromosome from their father, who always passes on mutated alleles",
      "The Y chromosome is much larger than the X and holds extra copies of recessive disease alleles",
      "Males have only one X chromosome, so one recessive allele is expressed with no matching allele on the Y",
      "Females destroy one of their X chromosomes during mitosis so they can never be carriers",
    ],
    answerIndex: 2,
    explanation:
      "The X chromosome is much larger than the Y chromosome and carries genes that have no matching allele on the Y, so a single recessive allele on a male's only X chromosome is always expressed (males cannot be carriers). A common trap is thinking the Y chromosome is larger or thinking fathers pass X-linked traits to their sons.",
    difficulty: "core",
    hints: [
      "Compare how many copies of an X-linked gene a male (XY) has versus a female (XX).",
      "Does the smaller Y chromosome carry a dominant allele to mask a recessive allele on the X?",
    ],
    strategy: "Explain sex-linked bias from X vs Y chromosome size and copy number",
    guideRef: "Codominance, Blood Groups and Sex Determination",
  },
  {
    id: "bio-inheritance-bm4-15",
    question:
      "In the human ABO blood group system, three alleles control red blood cell surface antigens: Iᴬ, Iᴮ, and i. Which statement correctly describes their dominance relationships and the antigens they produce?",
    options: [
      "Iᴬ and Iᴮ are codominant producing antigens A and B respectively, while both are dominant over i which makes no antigen",
      "Iᴬ is completely dominant over Iᴮ, while i is codominant with both and produces antigen O on red blood cells",
      "All three alleles Iᴬ, Iᴮ, and i are equally codominant, so every individual makes three different surface antigens",
      "Only the recessive allele i produces surface antigens on red blood cells, while Iᴬ and Iᴮ suppress antigen production",
    ],
    answerIndex: 0,
    explanation:
      "In the ABO multiple-allele system, Iᴬ codes for antigen A, Iᴮ codes for antigen B, and i produces no antigen; Iᴬ and Iᴮ are codominant (both expressed together in blood group AB) and both are dominant over i. A common misconception is thinking the i allele produces an 'O antigen', whereas blood group O (ii) actually lacks both A and B antigens.",
    difficulty: "core",
    hints: [
      "Think about why a person with genotype Iᴬ Iᴮ has blood group AB rather than just A or just B.",
      "Does the recessive allele i code for a surface antigen, or does it produce no antigen at all?",
    ],
    strategy: "Separate codominance (Iᴬ with Iᴮ) from complete dominance (both over i)",
    guideRef: "Codominance, Blood Groups and Sex Determination",
  },
  {
    id: "bio-inheritance-bm4-16",
    question:
      "Extension (beyond 4BI1): Red-green colour blindness is X-linked recessive (Xᴺ = normal vision, Xⁿ = colour blind). A colour-blind man (Xⁿ Y) and a carrier woman (Xᴺ Xⁿ) have children. What percentage of their DAUGHTERS are expected to be colour blind?",
    options: [
      "0%",
      "25%",
      "100%",
      "50%",
    ],
    answerIndex: 3,
    explanation:
      "Every daughter inherits Xⁿ from her colour-blind father and either Xᴺ or Xⁿ from her carrier mother, giving daughters in a 1 : 1 ratio of Xᴺ Xⁿ (normal vision carrier) to Xⁿ Xⁿ (colour blind) — so 50% of daughters are expected to be colour blind. Students often mistakenly pick 25% (the proportion of ALL children who are colour-blind daughters) or 0% (wrongly thinking females cannot be colour blind).",
    difficulty: "challenge",
    hints: [
      "Which sex chromosome does a father ALWAYS pass to his daughters?",
      "List the two equally likely genotypes for daughters only from Xⁿ Y × Xᴺ Xⁿ.",
      "Check the wording: percentage of their DAUGHTERS, not percentage of all children.",
    ],
    strategy: "Restrict the denominator to the specified sex (daughters only)",
    guideRef: "Codominance, Blood Groups and Sex Determination",
  },
  {
    id: "bio-inheritance-bm4-17",
    question:
      "Two parents both have sickle-cell trait (genotype Hb^A Hb^S). What is the probability that their next child will inherit sickle-cell anaemia (genotype Hb^S Hb^S)?",
    options: [
      "0% (0/4)",
      "50% (2/4)",
      "25% (1/4)",
      "75% (3/4)",
    ],
    answerIndex: 2,
    explanation:
      "Crossing Hb^A Hb^S × Hb^A Hb^S produces offspring in the ratio 1 Hb^A Hb^A (normal) : 2 Hb^A Hb^S (sickle-cell trait) : 1 Hb^S Hb^S (sickle-cell anaemia), giving a 1/4 (25%) chance of sickle-cell anaemia. A common trap is choosing 50%, which is the probability of inheriting heterozygous sickle-cell trait rather than homozygous sickle-cell anaemia.",
    difficulty: "core",
    hints: [
      "Draw a Punnett square for Hb^A Hb^S × Hb^A Hb^S.",
      "Count how many out of the 4 squares have the homozygous Hb^S Hb^S genotype.",
    ],
    strategy: "Distinguish homozygous sickle-cell anaemia (1/4) from heterozygous trait (2/4)",
    guideRef: "Codominance, Blood Groups and Sex Determination",
  },
  {
    id: "bio-inheritance-bm4-18",
    question:
      "Which pair of 19th-century naturalists independently proposed the theory of evolution by natural selection?",
    options: [
      "Charles Darwin and Alfred Russel Wallace",
      "Charles Darwin and Louis Pasteur",
      "Alfred Russel Wallace and Robert Hooke",
      "Gregor Mendel and Alexander Fleming",
    ],
    answerIndex: 0,
    explanation:
      "Evolution by natural selection was proposed by Charles Darwin — published in On the Origin of Species (1859) — and independently formulated by Alfred Russel Wallace. Students often confuse Wallace with Gregor Mendel, who discovered the principles of Mendelian inheritance rather than natural selection.",
    difficulty: "warmup",
    hints: [
      "One scientist wrote On the Origin of Species in 1859.",
      "Recall which other 19th-century naturalist arrived at the same mechanism independently.",
    ],
    strategy: "Recall key historical contributors to evolutionary theory",
    guideRef: "Natural Selection, Evolution and Selective Breeding",
  },
  {
    id: "bio-inheritance-bm4-19",
    question:
      "A cactus has a thick water-storing stem and leaves reduced to spines, while a polar bear has thick insulating fur and white camouflage. What biological term describes inherited traits like these that improve survival and reproduction in a habitat?",
    options: [
      "Acquired habits",
      "Adaptive features",
      "Transgenic alleles",
      "Chromosomal errors",
    ],
    answerIndex: 1,
    explanation:
      "Adaptive features (also called adaptations) are inherited characteristics that increase an organism's chances of surviving and reproducing in its particular environment. A frequent misconception is calling them acquired habits, which implies traits developed during an organism's lifetime rather than inherited through genes.",
    difficulty: "core",
    hints: [
      "These traits are inherited and specifically suit the organism to its environment.",
      "Eliminate terms describing laboratory genetic modification or non-inherited behaviours.",
    ],
    strategy: "Match inherited survival traits to the correct biological term",
    guideRef: "Natural Selection, Evolution and Selective Breeding",
  },
  {
    id: "bio-inheritance-bm4-20",
    question:
      "In industrial cities during the 19th century, dark peppered moths became common on soot-blackened trees, yet after clean-air laws reduced pollution, pale speckled moths became common again. Which explanation best accounts for the recovery of the pale form?",
    options: [
      "Clean air caused dark moths to mutate their own DNA back into pale alleles during their lifetime",
      "Dark moths deliberately migrated away from cities as soon as soot levels started to drop",
      "Predatory birds stopped feeding on peppered moths altogether once air pollution decreased",
      "Tree bark lightened again, so pale moths were better camouflaged from birds and bred more",
    ],
    answerIndex: 3,
    explanation:
      "As pollution fell and pale lichens returned to tree bark, pale speckled moths became better camouflaged against predatory birds than dark moths, so pale moths survived longer and passed their alleles on more frequently. A classic misconception is thinking clean air directly caused dark moths to mutate into pale ones, rather than reversing the selection pressure.",
    difficulty: "challenge",
    hints: [
      "How did the background colour of tree bark change after clean-air laws took effect?",
      "Remember that natural selection works through differential survival and predation, not directed mutation.",
    ],
    strategy: "Trace how a reversing selection pressure shifts allele frequency back",
    guideRef: "Natural Selection, Evolution and Selective Breeding",
  },
];

const paper5Questions: MCQ[] = [
  {
    id: "bio-inheritance-bm5-01",
    question:
      "In genetic modification, what term is given to a gene taken from one organism and inserted into the DNA of a different organism?",
    options: [
      "Plasmid",
      "Transgene",
      "Anticodon",
      "Chromatid",
    ],
    answerIndex: 1,
    explanation:
      "A foreign gene inserted into another organism during genetic engineering is called a transgene, and the organism that receives it is now genetically modified (GM). If the gene came from a different species, the organism is also called transgenic. A common trap is confusing the transgene with a plasmid, which is the circular bacterial DNA loop acting as the carrier vector.",
    difficulty: "warmup",
    hints: [
      "Link this word to the adjective 'transgenic' used for genetically modified organisms.",
      "A plasmid carries the gene, whereas this term names the inserted gene itself.",
    ],
    strategy: "Distinguish the inserted gene (transgene) from its carrier (plasmid)",
    guideRef: "Genetic Modification and Cloning",
  },
  {
    id: "bio-inheritance-bm5-02",
    question:
      "Which type of enzyme is used in genetic engineering to cut the human insulin gene out of human DNA at a specific base sequence?",
    options: [
      "DNA ligase",
      "RNA polymerase",
      "Digestive amylase",
      "Restriction enzyme",
    ],
    answerIndex: 3,
    explanation:
      "Restriction enzymes recognise specific DNA base sequences and cut the DNA there, often leaving short single-stranded 'sticky ends'. Students frequently mix up restriction enzymes (molecular scissors that cut DNA) with DNA ligase (molecular glue that joins DNA pieces together).",
    difficulty: "warmup",
    hints: [
      "Think of the 'molecular scissors' of genetic modification.",
      "Do not confuse the enzyme that cuts DNA with the enzyme that seals it back together.",
    ],
    strategy: "Contrast molecular scissors (restriction enzyme) with molecular glue (DNA ligase)",
    guideRef: "Genetic Modification and Cloning",
  },
  {
    id: "bio-inheritance-bm5-03",
    question:
      "When engineering bacteria to manufacture human insulin, why must the bacterial plasmid be cut open using the SAME DNA-cutting enzyme that cut out the human insulin gene?",
    options: [
      "So that both DNA fragments have matching sticky ends that can pair up cleanly",
      "So that the enzyme also converts the plasmid into single-stranded messenger RNA",
      "So that the plasmid destroys all of the bacterium's own genes before fermentation",
      "So that no joining enzyme is needed to seal the bonds between the two DNA pieces",
    ],
    answerIndex: 0,
    explanation:
      "Cutting both the human DNA and the bacterial plasmid with the exact same restriction enzyme creates complementary 'sticky ends' whose exposed bases pair up so DNA ligase can join them permanently. A common error is thinking matching sticky ends eliminate the need for DNA ligase, which is still required to seal the backbone.",
    difficulty: "core",
    hints: [
      "What kind of overhangs does a restriction enzyme leave when it cuts DNA?",
      "Why would two different restriction enzymes leave incompatible ends?",
    ],
    strategy: "Connect same restriction enzyme → complementary sticky ends → clean joining",
    guideRef: "Genetic Modification and Cloning",
  },
  {
    id: "bio-inheritance-bm5-04",
    question:
      "Which enzyme joins a cut human insulin gene into an opened bacterial plasmid to seal the circular loop together?",
    options: [
      "Restriction enzyme",
      "RNA polymerase",
      "DNA ligase",
      "Pancreatic lipase",
    ],
    answerIndex: 2,
    explanation:
      "DNA ligase joins the sugar-phosphate backbones of the human insulin gene and the cut bacterial plasmid together, creating a complete loop of recombinant DNA. A frequent trap is choosing restriction enzyme, which cuts the DNA open rather than sealing the pieces together.",
    difficulty: "warmup",
    hints: [
      "Think of 'ligate' meaning to tie or bind together.",
      "This enzyme acts as molecular glue after the restriction enzyme makes its cuts.",
    ],
    strategy: "Match enzyme role: ligase = join/seal DNA",
    guideRef: "Genetic Modification and Cloning",
  },
  {
    id: "bio-inheritance-bm5-05",
    question:
      "In the genetic modification of bacteria to produce human insulin, what is the specific function of the bacterial plasmid?",
    options: [
      "It acts as an enzyme that cuts the insulin gene out of a human chromosome",
      "It acts as a vector that carries the insulin gene into the bacterial host cell",
      "It acts as a ribosome that directly links amino acids into insulin protein",
      "It acts as a fermenter nutrient supplying glucose to multiplying bacteria",
    ],
    answerIndex: 1,
    explanation:
      "A bacterial plasmid is a small circular loop of DNA that serves as a vector — a carrier used to transfer the inserted foreign gene into a host bacterium so it can be expressed. Students often confuse the plasmid vector with the restriction enzyme that cuts the gene or with the ribosome that translates mRNA.",
    difficulty: "core",
    hints: [
      "What biological word means a carrier that transfers genetic material into a host cell?",
      "Remember that plasmids are made of circular DNA, not protein.",
    ],
    strategy: "Identify the plasmid as the DNA vector",
    guideRef: "Genetic Modification and Cloning",
  },
  {
    id: "bio-inheritance-bm5-06",
    question:
      "What term describes the hybrid DNA molecule formed when a foreign gene from one species is joined into the opened circular DNA of a bacterial plasmid?",
    options: [
      "Recombinant DNA",
      "Messenger RNA",
      "A haploid gamete",
      "A polypeptide chain",
    ],
    answerIndex: 0,
    explanation:
      "When DNA from two different sources (a human gene and a bacterial plasmid) is joined together, the resulting hybrid molecule is called recombinant DNA. A common trap is picking messenger RNA, which is only produced later when the host bacterium transcribes the inserted gene.",
    difficulty: "core",
    hints: [
      "Notice the root word 'recombine' — combining DNA from two different organisms.",
      "The plasmid + inserted gene is still made of DNA, not RNA or protein.",
    ],
    strategy: "Link DNA from two organisms joined together → recombinant DNA",
    guideRef: "Genetic Modification and Cloning",
  },
  {
    id: "bio-inheritance-bm5-07",
    question:
      "After bacteria take up the modified plasmid carrying the human insulin gene, how is human insulin mass-produced for patients?",
    options: [
      "The bacteria are selectively bred with human cells over many generations",
      "The plasmids are implanted into surrogate sheep to produce insulin in milk",
      "The bacteria undergo meiosis on agar plates to double their insulin alleles",
      "The bacteria are grown in large fermenters and the insulin is harvested and purified",
    ],
    answerIndex: 3,
    explanation:
      "Transgenic bacteria are cultured in large industrial fermenters under ideal conditions so they multiply rapidly and produce large quantities of human insulin, which is then extracted and purified. A frequent misconception is confusing bacterial insulin fermentation with animal nuclear transfer cloning in surrogate mothers.",
    difficulty: "core",
    hints: [
      "Think of the large industrial vessels used to culture microorganisms at scale.",
      "Bacteria multiply rapidly by asexual division, not by meiosis or animal surrogacy.",
    ],
    strategy: "Trace the final industrial scaling step of bacterial GM",
    guideRef: "Genetic Modification and Cloning",
  },
  {
    id: "bio-inheritance-bm5-08",
    question:
      "'Golden rice' is a genetically modified crop engineered to produce beta-carotene in its grains. Which human nutritional deficiency was golden rice designed to help combat?",
    options: [
      "Vitamin C deficiency",
      "Iron deficiency",
      "Vitamin A deficiency",
      "Calcium deficiency",
    ],
    answerIndex: 2,
    explanation:
      "Golden rice carries genes that enable rice grains to make beta-carotene, which the human body converts into vitamin A, helping combat vitamin A deficiency. A common recall trap is confusing golden rice with vitamin C (scurvy) or iron (anaemia).",
    difficulty: "core",
    hints: [
      "Beta-carotene is the orange pigment (also found in carrots) that the body turns into a specific vitamin.",
      "Which vitamin is associated with healthy vision and prevented from deficiency by golden rice?",
    ],
    strategy: "Link beta-carotene in golden rice → vitamin A",
    guideRef: "Genetic Modification and Cloning",
  },
  {
    id: "bio-inheritance-bm5-09",
    question:
      "Which statement identifies a recognised ecological concern about growing genetically modified herbicide-resistant crops?",
    options: [
      "Inserted resistance genes could transfer to wild plant species and disrupt ecosystems",
      "Herbicide-resistant crops lose all chlorophyll and cannot photosynthesise in sunlight",
      "Inserting a foreign gene causes every plant cell to become haploid and stop dividing",
      "Modified crops cannot form cellulose cell walls and collapse during rainfall",
    ],
    answerIndex: 0,
    explanation:
      "Major concerns about GM crops include possible unwanted effects on wild species and ecosystems, transfer of inserted genes (such as herbicide resistance) to wild relatives, and ethical objections to manipulating DNA. Students are sometimes tempted by extreme biological claims, whereas GM crops still photosynthesise and grow normally.",
    difficulty: "core",
    hints: [
      "Think about pollen or genes moving from a farmed GM crop into nearby wild relatives.",
      "Focus on genuine ecological risks rather than impossible cellular failures.",
    ],
    strategy: "Evaluate realistic ecological risks of GM crops",
    guideRef: "Genetic Modification and Cloning",
  },
  {
    id: "bio-inheritance-bm5-10",
    question:
      "How does genetic modification differ most fundamentally from traditional selective breeding?",
    options: [
      "Genetic modification works only within one species, whereas selective breeding crosses kingdoms",
      "Genetic modification can move genes rapidly even between species, whereas selective breeding works slowly within one species",
      "Genetic modification relies on wild predators choosing parents, whereas selective breeding uses DNA ligase",
      "Genetic modification never alters proteins, whereas selective breeding changes DNA base-pairing rules",
    ],
    answerIndex: 1,
    explanation:
      "Selective breeding gradually shifts allele frequencies over many generations only within organisms that can interbreed (the same species), whereas genetic modification directly inserts specific genes much faster and even across completely different species (e.g. human into bacterium). A common trap is reversing the two descriptions.",
    difficulty: "core",
    hints: [
      "Can you selectively breed a human with a bacterium? Can you transfer a human gene into a bacterium?",
      "Compare both the speed and the species boundary of the two techniques.",
    ],
    strategy: "Contrast selective breeding (slow, same species) with GM (fast, cross-species)",
    guideRef: "Genetic Modification and Cloning",
  },
  {
    id: "bio-inheritance-bm5-11",
    question:
      "In plant micropropagation (tissue culture), small pieces of tissue from one prized parent plant are grown on sterile agar. What is a major advantage of this method?",
    options: [
      "It increases genetic diversity by forcing gametes to undergo crossing over",
      "It inserts bacterial plasmids into leaf cells to make human medicines",
      "It halves the chromosome number so the resulting crops need less water",
      "It rapidly produces many genetically identical, disease-free plants from one good parent",
    ],
    answerIndex: 3,
    explanation:
      "Micropropagation (tissue culture) uses mitosis of small tissue explants on nutrient agar to produce large numbers of genetically identical, disease-free clones rapidly from a single desirable parent plant. A frequent misconception is thinking tissue culture increases genetic variation — because it is cloning, genetic variation is minimal.",
    difficulty: "warmup",
    hints: [
      "Tissue culture is a form of cloning — are the new plants genetically identical or varied?",
      "Think about speed, uniformity, and sterile agar preventing disease.",
    ],
    strategy: "Connect tissue culture on sterile agar → rapid, identical, disease-free clones",
    guideRef: "Genetic Modification and Cloning",
  },
  {
    id: "bio-inheritance-bm5-12",
    question:
      "Dolly the sheep (1996) was cloned by nuclear transfer. Which statement accurately outlines how the cloned embryo was produced?",
    options: [
      "A sperm nucleus and egg nucleus from the same sheep were sealed with DNA ligase",
      "A haploid egg was split with a restriction enzyme and cultured on sterile agar",
      "A body-cell nucleus from the donor sheep was put into an enucleated egg cell and implanted in a surrogate",
      "Two diploid body cells from different sheep were fused to double the chromosome count",
    ],
    answerIndex: 2,
    explanation:
      "In animal cloning by nuclear transfer, the diploid nucleus of a body cell from the animal to be copied is inserted into an egg cell whose own nucleus has been removed, and the developing embryo is implanted into a surrogate mother. A common error is confusing animal cloning with genetic engineering tools like restriction enzymes and DNA ligase.",
    difficulty: "core",
    hints: [
      "Focus on the words 'nuclear transfer': which nucleus is removed, and which nucleus replaces it?",
      "Where must a mammalian embryo develop after it is created?",
    ],
    strategy: "Recall the 3 steps of nuclear transfer: body nucleus → empty egg → surrogate",
    guideRef: "Genetic Modification and Cloning",
  },
  {
    id: "bio-inheritance-bm5-13",
    question:
      "In a nuclear transfer cloning procedure, a body-cell nucleus from Sheep P is placed into an egg cell (with its nucleus removed) from Sheep Q, and the embryo is implanted into the uterus of Sheep R. Which sheep will the cloned lamb be genetically identical to?",
    options: [
      "Sheep Q only, because the lamb developed inside Sheep Q's egg cell",
      "Sheep R only, because Sheep R nourished the lamb during pregnancy",
      "Both Sheep P and Sheep R equally, as each provided half the chromosomes",
      "Sheep P only, because the lamb's chromosomes came from Sheep P's body-cell nucleus",
    ],
    answerIndex: 3,
    explanation:
      "Chromosomes (genes) are located inside the nucleus, so the cloned lamb inherits its nuclear DNA entirely from Sheep P, the donor of the body-cell nucleus. A classic exam trap is choosing Sheep R (the surrogate mother who only provides a uterus and nourishment) or Sheep Q (whose egg nucleus was removed before transfer).",
    difficulty: "challenge",
    hints: [
      "Where in a cell are chromosomes found?",
      "Trace which sheep actually supplied the nucleus that ended up in the embryo.",
    ],
    strategy: "Follow the nucleus: genetic identity comes from the nuclear donor",
    guideRef: "Genetic Modification and Cloning",
  },
  {
    id: "bio-inheritance-bm5-14",
    question:
      "A commercial grower plants an entire 500-hectare farm with a single cloned banana variety produced by tissue culture. What is the main biological risk of relying on a cloned population?",
    options: [
      "Low genetic variation means all plants share the same alleles, so one disease could wipe out the whole crop",
      "Cloned plants have haploid cells and cannot carry out mitosis to repair damaged leaves",
      "Tissue culture removes the cellulose cell wall so cloned plants burst after heavy rain",
      "Cloned plants undergo crossing over in every leaf cell, causing unpredictable fruit quality",
    ],
    answerIndex: 0,
    explanation:
      "The major biological trade-off of cloning is very low genetic variation: because every plant has identical alleles, none may possess resistance if a new pathogen or environmental change strikes, risking loss of the entire population. Students sometimes wrongly claim clones are haploid, whereas a clone has the same number of chromosomes as its parent plant (three sets, not two, in most of the bananas we eat).",
    difficulty: "core",
    hints: [
      "If one plant is susceptible to a new fungal disease, what will be true of all its clones?",
      "Think about the evolutionary value of genetic variation within a population.",
    ],
    strategy: "Link cloning → zero genetic variation → uniform vulnerability to disease",
    guideRef: "Genetic Modification and Cloning",
  },
  {
    id: "bio-inheritance-bm5-15",
    question:
      "Where inside a eukaryotic cell do the two stages of protein synthesis — transcription and translation — take place?",
    options: [
      "Transcription occurs at a ribosome in the cytoplasm, and translation occurs in the nucleus",
      "Transcription occurs in the nucleus, and translation occurs at a ribosome in the cytoplasm",
      "Both transcription and translation occur together inside the nucleus along chromosomes",
      "Both transcription and translation occur inside mitochondria on bacterial plasmids",
    ],
    answerIndex: 1,
    explanation:
      "Transcription takes place inside the nucleus where the chromosomal DNA template resides, producing mRNA that travels to the cytoplasm for translation at a ribosome. A very common mistake is swapping the two names or assuming both stages happen inside the nucleus.",
    difficulty: "warmup",
    hints: [
      "Remember alphabetical order: transCription comes before transLation.",
      "DNA never leaves the nucleus, whereas ribosomes sit in the cytoplasm.",
    ],
    strategy: "Map Stage 1 (transcription → nucleus) and Stage 2 (translation → ribosome)",
    guideRef: "DNA Structure & Protein Synthesis: Transcription & Translation (Triple 3.16B–3.18B)",
  },
  {
    id: "bio-inheritance-bm5-16",
    question:
      "During the second stage of protein synthesis (translation), what is the specific role of a transfer RNA (tRNA) molecule?",
    options: [
      "It unwinds the DNA double helix in the nucleus by breaking hydrogen bonds",
      "It carries the entire transcribed base sequence of a gene through a nuclear pore",
      "It carries a specific amino acid and pairs its anticodon with a complementary mRNA codon",
      "It cuts bacterial plasmids at specific palindromic sequences to leave sticky ends",
    ],
    answerIndex: 2,
    explanation:
      "Each tRNA molecule in the cytoplasm carries one specific amino acid at one end and a three-base anticodon at the other that transiently pairs with a complementary mRNA codon on the ribosome, ensuring amino acids join in the right order. Students often confuse tRNA with mRNA, which carries the full gene transcript out of the nucleus.",
    difficulty: "core",
    hints: [
      "Look at the two ends of a tRNA molecule: what is attached at each end?",
      "Do not confuse messenger RNA (mRNA) with transfer RNA (tRNA).",
    ],
    strategy: "Distinguish mRNA (carries codons from nucleus) from tRNA (brings amino acids via anticodon)",
    guideRef: "DNA Structure & Protein Synthesis: Transcription & Translation (Triple 3.16B–3.18B)",
  },
  {
    id: "bio-inheritance-bm5-17",
    question:
      "As tRNA molecules align amino acids in sequence along an mRNA strand during translation, what type of chemical bond joins adjacent amino acids into a polypeptide chain?",
    options: [
      "Peptide bonds",
      "Hydrogen bonds",
      "Ionic bonds",
      "Ester bonds",
    ],
    answerIndex: 0,
    explanation:
      "At the ribosome, adjacent amino acids brought in by tRNA are linked by peptide bonds to build a polypeptide chain, which then folds into a functional protein. A common trap is picking hydrogen bonds, which temporarily hold the tRNA anticodon to the mRNA codon (and DNA base pairs together) rather than linking amino acids.",
    difficulty: "core",
    hints: [
      "Look at the name 'polypeptide chain' for a clue to the bond name.",
      "Hydrogen bonds hold base pairs together, not adjacent amino acids.",
    ],
    strategy: "Connect amino acids + polypeptide chain → peptide bonds",
    guideRef: "DNA Structure & Protein Synthesis: Transcription & Translation (Triple 3.16B–3.18B)",
  },
  {
    id: "bio-inheritance-bm5-18",
    question:
      "A short section of an mRNA molecule has the base sequence AUG CCU UAC. What was the complementary base sequence on the DNA template strand from which this mRNA was transcribed?",
    options: [
      "UAC GGA AUG",
      "ATG CCT TAC",
      "TGC GGA ATC",
      "TAC GGA ATG",
    ],
    answerIndex: 3,
    explanation:
      "Working backwards from mRNA to DNA template (mRNA A←T, U←A, C←G, G←C): AUG came from TAC, CCU came from GGA, and UAC came from ATG — giving TAC GGA ATG. Two classic exam traps are writing UAC GGA AUG (putting uracil into DNA) or ATG CCT TAC (simply swapping U for T without taking the complementary strand).",
    difficulty: "challenge",
    hints: [
      "Work backwards base by base: mRNA A pairs with DNA T, mRNA U pairs with DNA A, and C pairs with G.",
      "Remember that DNA contains thymine (T), never uracil (U).",
      "Check your answer by transcribing it forwards back into mRNA.",
    ],
    strategy: "Reverse-transcribe mRNA → DNA (A→T, U→A, C→G, G→C) and check forwards",
    guideRef: "DNA Structure & Protein Synthesis: Transcription & Translation (Triple 3.16B–3.18B)",
  },
  {
    id: "bio-inheritance-bm5-19",
    question:
      "A single-base mutation inside the coding region of a gene for an enzyme changes one codon so that a different amino acid is placed into the polypeptide chain. How could this stop the enzyme from working?",
    options: [
      "The altered base prevents the mRNA copy from exiting through a nuclear pore",
      "The changed amino acid causes the ribosome to break all hydrogen bonds in nuclear DNA",
      "The different amino acid can alter polypeptide folding and change the active site's shape",
      "The mutated codon forces the enzyme to convert its substrate into a nitrogenous base",
    ],
    answerIndex: 2,
    explanation:
      "Because an enzyme's 3D shape depends on its exact amino acid sequence, substituting a different amino acid can alter how the polypeptide folds, changing the shape of the active site so the substrate is no longer complementary. A common misconception is thinking a single-base mutation stops transcription or blocks nuclear pores.",
    difficulty: "challenge",
    hints: [
      "Follow the chain of cause and effect: DNA base → mRNA codon → amino acid → protein folding.",
      "Which specific region of an enzyme must stay complementary in shape to its substrate?",
    ],
    strategy: "Chain the steps: base change → amino acid change → folding → active site shape",
    guideRef: "DNA Structure & Protein Synthesis: Transcription & Translation (Triple 3.16B–3.18B)",
  },
  {
    id: "bio-inheritance-bm5-20",
    question:
      "A functional polypeptide chain consists of 120 amino acids. Counting only the coding nucleotides (ignoring stop codons and non-coding DNA), how many bases on the single DNA template strand coded for this polypeptide?",
    options: [
      "40 bases",
      "360 bases",
      "120 bases",
      "720 bases",
    ],
    answerIndex: 1,
    explanation:
      "Each amino acid is coded by a three-base triplet (codon), so 120 amino acids require 120 × 3 = 360 bases along the single DNA template strand. Common calculation traps are dividing by 3 (giving 40), assuming 1 base per amino acid (giving 120), or doubling the result for both DNA strands (giving 720) when the question specifies the single template strand.",
    difficulty: "challenge",
    hints: [
      "One amino acid corresponds to one three-base triplet on the DNA template strand.",
      "Multiply the number of amino acids by 3, and check that the question asks for ONE strand only.",
    ],
    strategy: "Multiply amino acids × 3 for a single template strand",
    guideRef: "DNA Structure & Protein Synthesis: Transcription & Translation (Triple 3.16B–3.18B)",
  },
];

const paper6Questions: MCQ[] = [
  {
    id: "bio-inheritance-bm6-01",
    question:
      "A diploid root-tip cell of a pea plant contains 14 chromosomes. How many chromosomes are present in a pollen grain (gamete) and in a newly formed zygote immediately after fertilisation?",
    options: [
      "Pollen grain: 14; Zygote: 28",
      "Pollen grain: 7; Zygote: 7",
      "Pollen grain: 7; Zygote: 14",
      "Pollen grain: 14; Zygote: 14",
    ],
    answerIndex: 2,
    explanation:
      "A pea root-tip cell is diploid (2n = 14), so a haploid pollen grain produced by meiosis has n = 7 chromosomes, and fertilisation fuses two haploid gametes (7 + 7) to restore the diploid zygote (2n = 14). A common trap is thinking the zygote stays haploid (7) or doubles to 28.",
    difficulty: "core",
    hints: [
      "Gametes are haploid (half of 2n).",
      "A zygote forms when a male gamete (n) fuses with a female gamete (n).",
    ],
    strategy: "Track ploidy through the life cycle: 2n → n (meiosis) → 2n (fertilisation)",
    guideRef: "DNA, Genes and Chromosomes",
  },
  {
    id: "bio-inheritance-bm6-02",
    question:
      "Extension (beyond 4BI1): Which pair of processes occurring during meiosis both directly generate new genetic combinations in gametes?",
    options: [
      "Crossing over in prophase I and independent assortment in metaphase I",
      "DNA duplication before mitosis and cell splitting during tissue repair",
      "Transcription of mRNA in the nucleus and translation at cytoplasmic ribosomes",
      "Nuclear transfer into an empty egg and embryo growth in a surrogate mother",
    ],
    answerIndex: 0,
    explanation:
      "Meiosis creates genetically distinct gametes through two mechanisms: crossing over (exchange of segments between homologous chromosomes in prophase I) and independent assortment (random orientation of homologous pairs at the equator in metaphase I). Students often confuse these with protein synthesis or mitosis, neither of which reshuffles alleles between chromosomes.",
    difficulty: "core",
    hints: [
      "Recall the two named sources of genetic variation inside meiosis I.",
      "Eliminate processes involved in protein synthesis, mitosis, or cloning.",
    ],
    strategy: "Recall the two meiotic variation engines: crossing over + independent assortment",
    guideRef: "Mitosis and Meiosis",
  },
  {
    id: "bio-inheritance-bm6-03",
    question:
      "A skin cell and a sperm cell are collected from the same healthy man. Which statement correctly compares their chromosome number and genetic similarity to other cells of the same type?",
    options: [
      "Both cells are diploid (46 chromosomes), but only the sperm cell underwent DNA replication",
      "The skin cell is haploid (23 chromosomes) for fast repair; the sperm cell is diploid (46)",
      "Both cells are haploid (23 chromosomes) and genetically identical because they share one parent",
      "The skin cell is diploid (46) and identical to other skin cells; the sperm is haploid (23) and unique",
    ],
    answerIndex: 3,
    explanation:
      "Skin cells are diploid body cells (2n = 46) produced by mitosis and are genetically identical to one another, whereas sperm cells are haploid gametes (n = 23) produced by meiosis and are genetically distinct due to crossing over and independent assortment. A common misconception is thinking all sperm from the same man are genetically identical.",
    difficulty: "challenge",
    hints: [
      "Decide which cell is made by mitosis and which cell is made by meiosis.",
      "Compare both chromosome count (46 vs 23) and genetic variation (identical vs unique).",
    ],
    strategy: "Compare body cell (mitosis, 2n, identical) vs gamete (meiosis, n, varied)",
    guideRef: "Mitosis and Meiosis",
  },
  {
    id: "bio-inheritance-bm6-04",
    question:
      "In a species of bean plant, purple pods (P) are dominant over yellow pods (p). A cross between two bean plants yields 49 offspring with purple pods and 51 offspring with yellow pods. What are the genotypes of the two parent plants?",
    options: [
      "PP × pp (homozygous purple × yellow)",
      "Pp × pp (heterozygous purple × yellow)",
      "Pp × Pp (two heterozygous purple plants)",
      "PP × Pp (homozygous × heterozygous purple)",
    ],
    answerIndex: 1,
    explanation:
      "The observed offspring count of 49 purple : 51 yellow is very close to a 1 : 1 phenotype ratio, which is the signature of a heterozygous × homozygous recessive cross (Pp × pp). A common trap is choosing Pp × Pp (which gives a 3 : 1 ratio) or PP × pp (which gives 100% purple pods).",
    difficulty: "core",
    hints: [
      "Approximate the ratio 49 : 51 to the nearest simple whole-number ratio.",
      "Which monohybrid cross yields a 1 : 1 ratio of dominant to recessive phenotypes?",
    ],
    strategy: "Match empirical 1:1 offspring counts back to a heterozygote × recessive cross",
    guideRef: "Monohybrid Crosses and Punnett Squares",
  },
  {
    id: "bio-inheritance-bm6-05",
    question:
      "Polydactyly (extra fingers or toes) is caused by a dominant allele (D). An unaffected woman (dd) has children with a man who has polydactyly and whose mother was unaffected. What is the probability that their first child will be unaffected?",
    options: [
      "0%",
      "25%",
      "50%",
      "75%",
    ],
    answerIndex: 2,
    explanation:
      "Because the man's mother was unaffected (dd), she must have passed a d allele to him; since he has polydactyly, his genotype is Dd. Crossing Dd × dd produces 50% Dd (affected) and 50% dd (unaffected), so there is a 50% probability of an unaffected child. Students often err by assuming the affected man is DD (giving 0%) or doing Dd × Dd (giving 25%).",
    difficulty: "challenge",
    hints: [
      "Use the man's unaffected mother (dd) to deduce whether the man is DD or Dd.",
      "Now cross the man's genotype with the unaffected woman's genotype (dd).",
    ],
    strategy: "Use family history to pin down a parent's genotype before crossing",
    guideRef: "Monohybrid Crosses and Punnett Squares",
  },
  {
    id: "bio-inheritance-bm6-06",
    question:
      "A baby has blood group O (genotype ii), and her mother has blood group A. Which genotype could the baby's biological father NOT have?",
    options: [
      "Iᴬ i (blood group A)",
      "Iᴮ i (blood group B)",
      "ii (blood group O)",
      "Iᴬ Iᴮ (blood group AB)",
    ],
    answerIndex: 3,
    explanation:
      "To inherit blood group O (ii), the baby must receive one recessive i allele from her mother (making the mother Iᴬ i) and one i allele from her biological father. A father with genotype Iᴬ Iᴮ carries no i allele and can only pass on Iᴬ or Iᴮ, so he cannot have a blood group O child. A common trap is assuming a blood group A or B father cannot father an O child, forgetting that Iᴬ i and Iᴮ i both carry i.",
    difficulty: "core",
    hints: [
      "For a baby to be ii, what allele must EVERY possible biological father be able to contribute?",
      "Check each father genotype to find the one that lacks an i allele.",
    ],
    strategy: "Work backwards from a homozygous recessive (ii) child to required parental alleles",
    guideRef: "Codominance, Blood Groups and Sex Determination",
  },
  {
    id: "bio-inheritance-bm6-07",
    question:
      "Extension (beyond 4BI1): Haemophilia is an X-linked recessive condition (Xᴴ = normal clotting, Xʰ = haemophilia). An affected father (Xʰ Y) and a homozygous unaffected mother (Xᴴ Xᴴ) have children. What are the expected genotypes and phenotypes of all their children?",
    options: [
      "All daughters are unaffected carriers (Xᴴ Xʰ), and all sons are unaffected (Xᴴ Y)",
      "All sons have haemophilia (Xʰ Y), and all daughters are homozygous normal (Xᴴ Xᴴ)",
      "Half of the sons have haemophilia (Xʰ Y), and half of the daughters are affected",
      "All daughters have haemophilia (Xʰ Xʰ), and all sons are unaffected carriers (Xᴴ Y)",
    ],
    answerIndex: 0,
    explanation:
      "The affected father (Xʰ Y) passes his Xʰ chromosome to all daughters (who also get Xᴴ from their mother, making every daughter an unaffected carrier Xᴴ Xʰ) and passes his Y chromosome to all sons (who get Xᴴ from their mother, making every son unaffected Xᴴ Y). A very common misconception is thinking an affected father passes an X-linked disorder directly to his sons.",
    difficulty: "challenge",
    hints: [
      "An affected father passes Y to his sons and Xʰ to his daughters.",
      "The mother is Xᴴ Xᴴ, so she gives Xᴴ to every child — combine this with the father's gametes.",
    ],
    strategy: "Remember: fathers NEVER pass X-linked traits to sons, but ALWAYS pass their X to daughters",
    guideRef: "Codominance, Blood Groups and Sex Determination",
  },
  {
    id: "bio-inheritance-bm6-08",
    question:
      "Extension (beyond 4BI1): When writing genotypes for X-linked traits such as colour blindness or haemophilia, why must alleles always be written attached to the X chromosome (e.g. Xᴴ Xʰ and Xʰ Y) rather than as bare letters?",
    options: [
      "Bare letters are reserved exclusively for codominant blood groups and never for recessive traits",
      "Attaching alleles to the X preserves the fact that males carry only one copy while females carry two",
      "Writing an X shows that the gene is carried inside mitochondria rather than on nuclear chromosomes",
      "Without the X symbol, a Punnett square cannot tell whether the parents are diploid or haploid",
    ],
    answerIndex: 1,
    explanation:
      "Writing sex-linked alleles attached to the X chromosome (with no matching allele on the Y) retains the crucial information that males carry only one copy of the gene while females carry two, which explains why males cannot be carriers. Dropping the X leads students to accidentally give males two alleles like an autosomal gene.",
    difficulty: "challenge",
    hints: [
      "Compare the genotype Xʰ Y with writing just 'h' or 'hh' — what crucial genetic information disappears?",
      "Think about why males and females inherit X-linked traits differently.",
    ],
    strategy: "Keep alleles attached to X so male hemizygosity (one copy) is never lost",
    guideRef: "Codominance, Blood Groups and Sex Determination",
  },
  {
    id: "bio-inheritance-bm6-09",
    question:
      "Extension (beyond 4BI1): In a family pedigree showing a rare inherited disorder, nearly all affected individuals are male, and unaffected carrier females pass the condition to about half of their sons. Which inheritance pattern does this most strongly suggest?",
    options: [
      "Autosomal dominant inheritance",
      "Environmental continuous variation",
      "Codominant multiple-allele inheritance",
      "X-linked recessive inheritance",
    ],
    answerIndex: 3,
    explanation:
      "When almost all affected individuals in a pedigree are male and unaffected carrier mothers pass the condition to roughly half their sons, the pattern strongly indicates X-linked recessive inheritance. Students often confuse this with autosomal dominant inheritance, which affects males and females equally and has no unaffected carriers.",
    difficulty: "core",
    hints: [
      "Notice the strong sex bias: almost all affected people are male.",
      "Unaffected mothers passing a trait to half their sons is a hallmark of which sex chromosome?",
    ],
    strategy: "Spot the male-heavy pedigree signature of X-linked recessive traits",
    guideRef: "Codominance, Blood Groups and Sex Determination",
  },
  {
    id: "bio-inheritance-bm6-10",
    question:
      "Extension (beyond 4BI1): Which comparison correctly distinguishes sickle-cell anaemia from Down's syndrome in terms of the scale of genetic mutation?",
    options: [
      "Sickle-cell anaemia involves an extra chromosome 21, while Down's syndrome is a single-base swap",
      "Both conditions arise from somatic skin-cell mutations caused by UV light after birth",
      "Sickle-cell anaemia is a single-gene point mutation, while Down's syndrome is a chromosomal mutation",
      "Sickle-cell anaemia is purely environmental, while Down's syndrome is a single-gene codominant trait",
    ],
    answerIndex: 2,
    explanation:
      "Sickle-cell anaemia is a classic gene (point) mutation — a single base change in the haemoglobin gene swapping one amino acid — whereas Down's syndrome is a chromosomal mutation caused by having three copies of chromosome 21 instead of two. A common exam trap is reversing the two examples of gene versus chromosomal mutations.",
    difficulty: "core",
    hints: [
      "Match each condition to its scale: one changed DNA base vs one entire extra chromosome.",
      "Recall which condition involves haemoglobin and which involves chromosome 21.",
    ],
    strategy: "Contrast gene/point mutation (sickle cell) with chromosomal mutation (Down's syndrome)",
    guideRef: "Variation, Mutation and Sources of Genetic Difference",
  },
  {
    id: "bio-inheritance-bm6-11",
    question:
      "Which statement accurately summarises the nature and inheritance of genetic mutations?",
    options: [
      "Most mutations are neutral, some are harmful, very rarely one is beneficial, and only gamete mutations are inherited",
      "Most mutations are beneficial, they happen deliberately when environments change, and body-cell mutations are inherited",
      "Every DNA mutation is fatal before birth, so mutations cannot provide new alleles for natural selection",
      "Mutations happen only after exposure to artificial X-rays and never occur spontaneously in nature",
    ],
    answerIndex: 0,
    explanation:
      "Mutations are random, spontaneous changes in genetic material: most are neutral, some are harmful, very rarely one is beneficial, and only mutations in gametes (or gamete-forming cells) are passed to offspring. A frequent student misconception is believing all mutations are harmful or that organisms mutate intentionally to survive.",
    difficulty: "core",
    hints: [
      "Are mutations intentional responses to the environment, or random events?",
      "Check both the effect distribution (neutral/harmful/rarely beneficial) and which cells pass them on.",
    ],
    strategy: "Audit every clause of a multi-part biological statement",
    guideRef: "Variation, Mutation and Sources of Genetic Difference",
  },
  {
    id: "bio-inheritance-bm6-12",
    question:
      "A biologist collects survey data on two human traits: Trait X is graphed as four separate bars with no intermediate values, while Trait Y forms a smooth bell-shaped curve across a wide range. Which pair correctly identifies Trait X and Trait Y?",
    options: [
      "Trait X: adult height; Trait Y: ABO blood group",
      "Trait X: ABO blood group; Trait Y: adult height",
      "Trait X: body mass; Trait Y: foot length",
      "Trait X: tongue rolling; Trait Y: sickle-cell disease",
    ],
    answerIndex: 1,
    explanation:
      "Separate bars with no intermediates represent discontinuous variation such as ABO blood group (four discrete categories: A, B, AB, O), whereas a smooth bell-shaped normal curve represents continuous variation such as adult height. A common trap is reversing the order of the two traits when reading the graph descriptions.",
    difficulty: "core",
    hints: [
      "Four discrete categories with gaps between bars → which well-known human trait has 4 categories?",
      "A smooth bell-shaped curve → continuous variation controlled by many genes and environment.",
    ],
    strategy: "Match bar chart (discontinuous) vs bell curve (continuous) in exact X–Y order",
    guideRef: "Variation, Mutation and Sources of Genetic Difference",
  },
  {
    id: "bio-inheritance-bm6-13",
    question:
      "Why can a bacterial population evolve resistance to a new antibiotic far more rapidly than a population of large mammals can evolve a new adaptive feature?",
    options: [
      "Bacteria reproduce very rapidly, allowing rare resistance alleles to spread across many generations quickly",
      "Antibiotics directly rewrite bacterial DNA so every cell receives a working resistance gene immediately",
      "Bacteria have 46 pairs of chromosomes, giving them far more alleles for crossing over than mammals",
      "Bacteria reproduce solely by meiosis, eliminating all non-resistant alleles in a single cell division",
    ],
    answerIndex: 0,
    explanation:
      "When an antibiotic kills non-resistant cells, surviving bacteria with a pre-existing resistance mutation multiply extremely quickly, so allele frequencies shift over many generations in a very short time. A classic exam misconception is claiming the antibiotic *causes* or rewrites the resistance mutation instead of selecting pre-existing resistant bacteria.",
    difficulty: "core",
    hints: [
      "Evolution by natural selection happens across generations — compare generation time in bacteria vs mammals.",
      "Eliminate any option claiming the antibiotic creates the mutation.",
    ],
    strategy: "Connect short generation time (rapid reproduction) to fast allele-frequency shifts",
    guideRef: "Natural Selection, Evolution and Selective Breeding",
  },
  {
    id: "bio-inheritance-bm6-14",
    question:
      "A student writes: 'Giraffes stretched their necks to reach high leaves, which changed their DNA so their offspring inherited longer necks.' Why is this explanation scientifically incorrect according to Darwin's theory of natural selection?",
    options: [
      "Giraffes show zero genetic variation in neck length because height is discontinuous",
      "Evolution happens only through selective breeding by humans and never in wild herds",
      "Longer necks are caused by chromosomal mutations that cannot enter gametes",
      "Natural selection acts on pre-existing heritable variation rather than traits acquired in life",
    ],
    answerIndex: 3,
    explanation:
      "Natural selection works because heritable variation in neck length already exists in the population (from random mutations and meiosis); individuals born with longer necks survive better and pass on those alleles, whereas stretching during a giraffe's lifetime does not alter its gamete DNA. Confusing inherited variation with acquired characteristics (Lamarckism) is one of the most frequent IGCSE biology errors.",
    difficulty: "challenge",
    hints: [
      "Does exercising or stretching a body part change the DNA sequence inside gametes?",
      "Start with pre-existing genetic variation rather than changes acquired during life.",
    ],
    strategy: "Reject Lamarckian acquired traits; apply Darwinian pre-existing variation",
    guideRef: "Natural Selection, Evolution and Selective Breeding",
  },
  {
    id: "bio-inheritance-bm6-15",
    question:
      "A dairy farmer aims to increase the average milk yield of a cattle herd over ten generations using selective breeding. Which procedure should the farmer follow?",
    options: [
      "Expose every cow to X-rays so beneficial milk-yield mutations appear simultaneously in all cows",
      "Feed all cows extra protein and rely on calves automatically inheriting the higher yield",
      "Breed cows with the highest milk yields and bulls from high-yield lines, repeating each generation",
      "Allow the whole herd to mate randomly so natural predators choose which calves survive",
    ],
    answerIndex: 2,
    explanation:
      "In selective breeding (artificial selection), humans choose individuals displaying the most desirable traits to breed together and repeat this selection over many generations to gradually shift the population towards the desired phenotype. A common trap is assuming improved feeding alone creates a heritable increase in milk yield.",
    difficulty: "core",
    hints: [
      "Who acts as the selection pressure in selective breeding?",
      "Remember that selective breeding must be repeated across multiple generations using the best-performing parents.",
    ],
    strategy: "Apply the 3-step selective breeding loop: select best → breed → repeat over generations",
    guideRef: "Natural Selection, Evolution and Selective Breeding",
  },
  {
    id: "bio-inheritance-bm6-16",
    question:
      "Which sequence accurately orders the stages of evolution by natural selection in a wild population?",
    options: [
      "Selection pressure → intentional mutation → equal survival of offspring → unchanged allele frequency",
      "Heritable variation → selection pressure → differential survival and reproduction → allele frequency shift",
      "Overproduction of clones → identical adaptations → random extinction → dominance of recessive alleles",
      "Environmental stretching during life → acquired genes copied → rapid meiosis → fixed population traits",
    ],
    answerIndex: 1,
    explanation:
      "Natural selection starts with pre-existing heritable variation, followed by competition or selection pressure; better-adapted individuals survive and reproduce more, passing on favourable alleles so allele frequencies shift over generations. Students often slip up by placing selection pressure before variation or describing mutations as intentional.",
    difficulty: "core",
    hints: [
      "Variation must exist in the population BEFORE selection pressure acts.",
      "What is the final population-level outcome measured across generations?",
    ],
    strategy: "Follow the 4-link Darwinian chain: variation → selection → survival/breeding → allele shift",
    guideRef: "Natural Selection, Evolution and Selective Breeding",
  },
  {
    id: "bio-inheritance-bm6-17",
    question:
      "Which ordered sequence correctly outlines the steps used to genetically modify bacteria so they produce human insulin?",
    options: [
      "Join DNA with ligase → cut plasmid with restriction enzyme → isolate insulin gene → grow in fermenters",
      "Cut plasmid with DNA ligase → insert gene with RNA polymerase → purify insulin → culture in fermenters",
      "Transcribe insulin mRNA → cut ribosome with restriction enzyme → implant in sheep → harvest cells",
      "Cut gene and plasmid with same restriction enzyme → join with DNA ligase → insert into bacteria → grow in fermenters",
    ],
    answerIndex: 3,
    explanation:
      "First, both the human insulin gene and bacterial plasmid are cut with the same restriction enzyme (matching sticky ends); next, DNA ligase joins them into recombinant DNA; then the plasmid is taken up by bacteria, which multiply in large fermenters to manufacture insulin. A frequent exam error is reversing restriction enzyme and DNA ligase.",
    difficulty: "challenge",
    hints: [
      "You must cut DNA open BEFORE you can join pieces together.",
      "Verify the exact roles of restriction enzyme (cut) and DNA ligase (join).",
    ],
    strategy: "Order the GM pipeline: cut (restriction) → join (ligase) → insert → ferment",
    guideRef: "Genetic Modification and Cloning",
  },
  {
    id: "bio-inheritance-bm6-18",
    question:
      "A gardener propagates rare orchids by taking stem cuttings and growing them into adult plants. Compared with orchids grown from seeds formed by sexual reproduction, what is true of the plants grown from cuttings?",
    options: [
      "They are genetically identical clones of the parent plant formed through mitotic division",
      "They show wider genetic variation than seed-grown orchids because of crossing over in cuttings",
      "They contain half the normal chromosome number because cuttings grow by meiotic division",
      "They are transgenic organisms because cutting a stem inserts bacterial plasmids into leaves",
    ],
    answerIndex: 0,
    explanation:
      "Taking plant cuttings is a form of asexual cloning: cells divide by mitosis so every new plant is genetically identical to the single parent plant, unlike sexually produced seeds which combine alleles from meiosis and fertilisation. A common trap is confusing vegetative cloning with genetic modification (transgenic organisms).",
    difficulty: "core",
    hints: [
      "Do plant cuttings involve gametes, meiosis, or fertilisation?",
      "If only one parent's body cells divide by mitosis, how do the new plants compare genetically?",
    ],
    strategy: "Link plant cuttings → mitosis → genetically identical clones",
    guideRef: "Genetic Modification and Cloning",
  },
  {
    id: "bio-inheritance-bm6-19",
    question:
      "During transcription, hydrogen bonds break so a gene unwinds and unzips. If a segment of the exposed DNA template strand reads CGA TTC GCA, what is the base sequence of the complementary mRNA strand formed?",
    options: [
      "GCT AAG CGT",
      "GCU AAG CGU",
      "CGA UUC GCA",
      "GAU TTC GCU",
    ],
    answerIndex: 1,
    explanation:
      "During transcription, free RNA nucleotides pair complementarily with the DNA template strand using A→U, T→A, C→G, and G→C: CGA becomes GCU, TTC becomes AAG, and GCA becomes CGU — giving GCU AAG CGU. Two frequent exam traps are leaving T in the RNA strand (GCT AAG CGT) or copying the template strand directly with U for T (CGA UUC GCA).",
    difficulty: "challenge",
    hints: [
      "Pair each DNA base to its RNA complement: C↔G, T→A, and A→U.",
      "Check that your mRNA sequence contains NO thymine (T).",
    ],
    strategy: "Transcribe triplet by triplet using DNA→mRNA rules (A→U, T→A, C→G, G→C)",
    guideRef: "DNA Structure & Protein Synthesis: Transcription & Translation (Triple 3.16B–3.18B)",
  },
  {
    id: "bio-inheritance-bm6-20",
    question:
      "A double-stranded DNA molecule contains 1,000 base pairs (2,000 bases in total). Analysis shows that 320 of these bases are guanine (G). How many thymine (T) bases are present in this DNA molecule?",
    options: [
      "180",
      "320",
      "680",
      "1360",
    ],
    answerIndex: 2,
    explanation:
      "Because guanine pairs with cytosine, C also equals 320, so G + C = 640 bases. Subtracting from 2,000 total bases leaves 1,360 bases shared equally between adenine and thymine, giving 1,360 ÷ 2 = 680 thymine bases (equivalently, 1,000 base pairs − 320 G–C pairs = 680 A–T pairs). Common traps are forgetting to halve 1,360 or subtracting 640 from 1,000 base pairs and halving to get 180.",
    difficulty: "challenge",
    hints: [
      "1,000 base pairs means 2,000 individual bases in total — and G equals C.",
      "Subtract (G + C) from 2,000 to find the combined total of A + T.",
      "Divide (A + T) by 2 to find the number of thymine bases alone.",
    ],
    strategy: "Use total bases = 2 × base pairs, then T = (Total − 2G) ÷ 2",
    guideRef: "DNA Structure & Protein Synthesis: Transcription & Translation (Triple 3.16B–3.18B)",
  },
];

const extraPapers: Paper<MCQ>[] = [
  {
    id: "bio-inheritance-bankmcq-5",
    title: "Question Bank — MCQ Paper 5",
    description:
      "20 multiple-choice questions covering genetic modification, recombinant DNA, plant and animal cloning, and protein synthesis (transcription and translation).",
    questions: paper5Questions,
  },
  {
    id: "bio-inheritance-bankmcq-6",
    title: "Question Bank — MCQ Paper 6",
    description:
      "20 synoptic and application multiple-choice questions spanning DNA, cell division, inheritance calculations, codominance, sex linkage, variation, evolution, and biotechnology.",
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
