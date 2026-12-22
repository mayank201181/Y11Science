import type { MCQ, Paper } from "../../types";
import type { ExtraMcqBundle } from "./merge";

const p1Extra: MCQ[] = [
  {
    id: "bio-reproduction-bm1-11",
    question:
      "Strawberry plants send out horizontal runners and potato plants form underground tubers. What is true about the new plants grown from these structures?",
    options: [
      "They are genetically identical clones formed from one parent without gamete fusion",
      "They are genetically varied offspring formed by meiosis and random fertilisation",
      "They inherit half their chromosomes from a pollen grain and half from an ovule",
      "They can only survive if a mate of the same plant species grows nearby",
    ],
    answerIndex: 0,
    explanation:
      "Runners in strawberries and tubers in potatoes are examples of asexual reproduction, producing genetically identical clones from a single parent with no fusion of gametes. A common trap is assuming that because strawberries and potatoes are flowering plants, every method they use to reproduce must involve pollen, ovules, and genetic variation.",
    difficulty: "warmup",
    hints: [
      "Identify whether runners and tubers involve flowers, gametes, or a second parent.",
      "Recall what offspring produced from a single parent without fertilisation are called.",
    ],
    strategy: "Link plant vegetative propagation to asexual reproduction",
    guideRef: "Asexual vs Sexual Reproduction",
  },
  {
    id: "bio-reproduction-bm1-12",
    question:
      "What is the main function of the filament in the male part of a flowering plant?",
    options: [
      "To secrete sticky sugary nectar that attracts pollinating insects",
      "To guide the growing pollen tube down towards the ovule",
      "To enclose and shield the unopened flower bud from damage",
      "To act as a stalk that supports and positions the anther",
    ],
    answerIndex: 3,
    explanation:
      "The stamen consists of the anther and the filament; the filament is the stalk that holds up and positions the anther so pollen can be transferred to an insect or released into the wind. Students often confuse the filament with the style, which is the female stalk connecting the stigma to the ovary.",
    difficulty: "warmup",
    hints: [
      "Remember that the stamen has two parts: anther and filament.",
      "Think about which part makes pollen and which part physically holds it in place.",
    ],
    strategy: "Separate male stamen parts from female carpel parts",
    guideRef: "Sexual Reproduction in Flowering Plants",
  },
  {
    id: "bio-reproduction-bm1-13",
    question:
      "In the carpel of a flower, which structure connects the stigma directly to the ovary?",
    options: [
      "The filament",
      "The sepal",
      "The style",
      "The anther",
    ],
    answerIndex: 2,
    explanation:
      "The style is the stalk of the carpel that connects the sticky stigma to the ovary below and provides the tissue through which the pollen tube grows. A common mistake is picking the filament, which belongs to the male stamen rather than the female carpel.",
    difficulty: "warmup",
    hints: [
      "List the four parts of the carpel from top to bottom.",
      "Rule out structures that belong to the stamen or accessory flower parts.",
    ],
    strategy: "Trace the carpel anatomy from stigma down to ovary",
    guideRef: "Sexual Reproduction in Flowering Plants",
  },
  {
    id: "bio-reproduction-bm1-14",
    question:
      "Compared with asexual reproduction, why does sexual reproduction generally result in slower population growth?",
    options: [
      "Gametes produced by meiosis contain twice the normal diploid chromosome number",
      "Individuals must find a mate and only half the population can bear offspring",
      "Offspring formed by fertilisation are sterile clones unable to pass on alleles",
      "Sexual reproduction can only take place when environmental conditions change rapidly",
    ],
    answerIndex: 1,
    explanation:
      "Sexual reproduction is slower because organisms spend time and energy finding a mate, and typically only half the population (females) can produce offspring, whereas in asexual reproduction every individual can reproduce. Students sometimes wrongly think sexual offspring are clones or cannot reproduce themselves.",
    difficulty: "core",
    hints: [
      "Compare how many individuals in a sexually reproducing population actually produce offspring.",
      "Consider the extra step required before two gametes from different parents can fuse.",
    ],
    strategy: "Contrast population-growth trade-offs of sexual vs asexual reproduction",
    guideRef: "Asexual vs Sexual Reproduction",
  },
  {
    id: "bio-reproduction-bm1-15",
    question:
      "A wildflower is already exceptionally well adapted to a meadow whose climate and soil remain completely unchanged for decades. Why could reproducing asexually benefit this plant?",
    options: [
      "It preserves the well-adapted genotype in every clone while multiplying rapidly",
      "It reshuffles alleles by meiosis so every daughter plant develops new traits",
      "It increases resistance to newly introduced fungal diseases across the meadow",
      "It enables cross-pollination between unrelated plants to produce stronger seeds",
    ],
    answerIndex: 0,
    explanation:
      "In a stable, unchanging environment, asexual reproduction is advantageous because it rapidly multiplies offspring that keep the exact well-adapted genotype of the parent. A frequent misconception is believing sexual variation is always superior, even when breaking up a winning combination of alleles offers no immediate advantage.",
    difficulty: "core",
    hints: [
      "Notice the key phrase: the meadow's conditions remain completely unchanged.",
      "Ask whether keeping an already successful set of alleles or reshuffling them is better in a constant habitat.",
    ],
    strategy: "Match reproductive strategy to environmental stability",
    guideRef: "Asexual vs Sexual Reproduction",
  },
  {
    id: "bio-reproduction-bm1-16",
    question:
      "Which row correctly pairs two organisms with their natural method of asexual reproduction?",
    options: [
      "Bacteria using runners, and strawberries using binary fission",
      "Yeast using tubers, and potatoes using binary fission",
      "Strawberries using budding, and bacteria using tubers",
      "Bacteria using binary fission, and potatoes using tubers",
    ],
    answerIndex: 3,
    explanation:
      "Bacteria reproduce asexually by binary fission (splitting into two identical cells) and potatoes reproduce asexually using underground tubers, while yeast uses budding and strawberries send out runners. Mixing up microbial methods (binary fission and budding) with plant structures (runners and tubers) is a frequent recall slip.",
    difficulty: "core",
    hints: [
      "Match single-celled organisms to cellular splitting methods and plants to vegetative structures.",
      "Recall which starchy underground storage organ lets a potato plant grow new shoots.",
    ],
    strategy: "Pair each organism with its specific asexual mechanism",
    guideRef: "Asexual vs Sexual Reproduction",
  },
  {
    id: "bio-reproduction-bm1-17",
    question:
      "Why are petals classified as accessory parts of a flower rather than parts of the stamen or carpel?",
    options: [
      "They remain closed around the flower bud and drop off before flowering starts",
      "They manufacture haploid pollen grains whenever anthers fail to develop",
      "They help attract insect pollinators rather than directly producing or housing gametes",
      "They swell after fertilisation to form the protective outer coat of the seed",
    ],
    answerIndex: 2,
    explanation:
      "Petals are accessory flower structures whose main role (when coloured or scented) is to attract insect pollinators, whereas gametes are produced and housed in the stamen (anther) and carpel (ovule). A common trap is confusing petals with sepals (which protect the unopened bud) or ovules (which become seeds).",
    difficulty: "core",
    hints: [
      "Distinguish structures that make or hold gametes from structures that assist pollination or protection.",
      "Think about what brightly coloured petals actually do for an insect-pollinated flower.",
    ],
    strategy: "Classify flower structures into male, female, and accessory roles",
    guideRef: "Sexual Reproduction in Flowering Plants",
  },
  {
    id: "bio-reproduction-bm1-18",
    question:
      "Over several decades, a wetland gradually dries out. How does sexual reproduction help a native plant species survive this environmental shift?",
    options: [
      "Genetic variation creates new allele combinations, allowing better-adapted plants to survive via natural selection",
      "Fertilisation forces every parent plant to mutate the exact same drought-resistant allele immediately",
      "A single parent can produce identical clones quickly enough to stop the wetland from losing water",
      "Meiosis removes all harmful alleles from gametes before pollination takes place in dry weather",
    ],
    answerIndex: 0,
    explanation:
      "Sexual reproduction generates genetic variation through meiosis and random fertilisation; some offspring may inherit allele combinations that tolerate drier soil better, surviving and reproducing through natural selection. Students often fall for the trap that organisms purposefully mutate on demand in response to environmental stress.",
    difficulty: "core",
    hints: [
      "Recall why genetic variation is specifically advantageous when an environment changes.",
      "Connect variation among offspring to the process of natural selection.",
    ],
    strategy: "Link sexual variation to natural selection under changing conditions",
    guideRef: "Asexual vs Sexual Reproduction",
  },
  {
    id: "bio-reproduction-bm1-19",
    question:
      "A plant breeder removes all immature anthers from a flower, covers it with a fine bag, and later brushes pollen from another plant of the same species onto its stigma. What has the breeder ensured?",
    options: [
      "Asexual cloning of the flower by preventing any gametes from forming",
      "Self-pollination of the flower while blocking insects from taking its nectar",
      "Wind pollination of the flower by increasing the surface area of the stigma",
      "Cross-pollination between two plants while preventing self-pollination",
    ],
    answerIndex: 3,
    explanation:
      "Removing the flower's own anthers stops self-pollination, bagging prevents stray pollen from landing on the stigma, and transferring pollen from a different plant of the same species guarantees controlled cross-pollination. A common error is thinking removing anthers prevents all sexual reproduction, overlooking that the female carpel remains intact.",
    difficulty: "challenge",
    hints: [
      "Ask what removing the flower's own anthers prevents.",
      "Check whether the pollen applied later comes from the same plant or a different plant.",
      "Recall the exact definition of cross-pollination.",
    ],
    strategy: "Analyse each experimental manipulation step by step",
    guideRef: "Sexual Reproduction in Flowering Plants",
  },
  {
    id: "bio-reproduction-bm1-20",
    question:
      "A bee visits a dandelion and then lands on a buttercup, transferring dandelion pollen onto the buttercup's stigma. Why does this fail to cause fertilisation?",
    options: [
      "Insect-borne pollen loses its male nucleus as soon as it touches a sticky stigma",
      "Pollination requires transfer of pollen to a stigma of the same species to succeed",
      "Buttercup flowers can only fertilise themselves using airborne pollen from wind currents",
      "Dandelion pollen grains are diploid and cannot divide inside a buttercup ovary",
    ],
    answerIndex: 1,
    explanation:
      "Pollination is specifically the transfer of pollen from an anther to a stigma of the same species; pollen from a different species cannot normally germinate a compatible pollen tube down the style to fertilise the ovule. Students frequently overlook the 'same species' requirement in the definition of pollination.",
    difficulty: "challenge",
    hints: [
      "Re-read the strict biological definition of pollination.",
      "Notice that dandelion and buttercup are two completely different flowering plant species.",
      "Think about whether incompatible foreign pollen can grow a pollen tube to the ovule.",
    ],
    strategy: "Apply the species-specificity condition in pollination",
    guideRef: "Sexual Reproduction in Flowering Plants",
  },
];

const p2Extra: MCQ[] = [
  {
    id: "bio-reproduction-bm2-11",
    question:
      "Following successful fertilisation inside a flowering plant, what does the fertilised ovule develop into?",
    options: [
      "The fleshy outer fruit wall",
      "The protective green sepal",
      "The seed holding the embryo",
      "The sticky pollen-catching stigma",
    ],
    answerIndex: 2,
    explanation:
      "After fertilisation, the zygote develops into an embryo inside the ovule, and the ovule itself becomes the seed, while the ovary wall becomes the fruit. A very common exam mistake is swapping these two post-fertilisation outcomes and claiming the ovule becomes the fruit.",
    difficulty: "warmup",
    hints: [
      "Remember the pair of post-fertilisation changes: ovule and ovary wall.",
      "Which structure sits inside the fruit and holds the developing plant embryo?",
    ],
    strategy: "Distinguish ovule → seed from ovary wall → fruit",
    guideRef: "Sexual Reproduction in Flowering Plants",
  },
  {
    id: "bio-reproduction-bm2-12",
    question:
      "Why do wind-pollinated flowers such as grass have large, feathery stigmas hanging outside the flower?",
    options: [
      "To provide a large surface area that catches airborne pollen grains effectively",
      "To hold pools of sugary nectar where visiting insects can land and feed",
      "To shield the anthers from rain while keeping pollen dry inside the petals",
      "To brush spiky, sticky pollen grains off the backs of visiting bees",
    ],
    answerIndex: 0,
    explanation:
      "A large, feathery stigma hanging outside a wind-pollinated flower maximises the surface area exposed to air currents, increasing the chance of trapping wind-borne pollen grains. Students sometimes confuse feathery external stigmas with sticky internal stigmas, which are adapted for insect pollination.",
    difficulty: "warmup",
    hints: [
      "Think about how pollen reaches a grass flower — by insects or by moving air?",
      "In biology, a feathery branching structure serves a classic geometric purpose.",
    ],
    strategy: "Connect feathery external morphology to airborne capture",
    guideRef: "Insect- vs Wind-Pollinated Flowers",
  },
  {
    id: "bio-reproduction-bm2-13",
    question:
      "Sycamore fruits have wing-like blades and dandelion fruits carry parachutes of fine hairs. How do both adaptations assist seed dispersal?",
    options: [
      "They trap bubbles of air so the seeds float long distances across rivers",
      "They snag tightly onto the fur or feathers of passing mammals and birds",
      "They dry out suddenly and split open to fling the seeds away explosively",
      "They increase surface area so air currents carry the light seeds far away",
    ],
    answerIndex: 3,
    explanation:
      "Wings (sycamore) and parachutes of hairs (dandelion) give light seeds a large surface area relative to their mass, allowing air currents to carry them away from the parent plant by wind dispersal. A common trap is confusing fine parachute hairs with hooked burrs, which attach to animal fur.",
    difficulty: "core",
    hints: [
      "Picture what happens when you blow on a dandelion clock or drop a sycamore wing.",
      "Link the extra surface area to the dispersal vector that slows falling.",
    ],
    strategy: "Match fruit structure to its specific dispersal vector",
    guideRef: "Sexual Reproduction in Flowering Plants",
  },
  {
    id: "bio-reproduction-bm2-14",
    question:
      "Blackberries and tomatoes form brightly coloured, sweet, succulent fruits containing tough seeds. How does this adaptation help disperse the seeds?",
    options: [
      "Sweet juice dissolves the seed coat immediately so germination starts inside the fruit",
      "Animals eat the fruit and tough seeds pass undigested in faeces away from the parent",
      "Bright colours reflect heat so the fleshy fruit dries out and explodes violently",
      "Succulent flesh makes the fruit light enough to drift kilometres on gentle breezes",
    ],
    answerIndex: 1,
    explanation:
      "Animals are attracted to eat succulent, sweet, brightly coloured fruits; the tough seeds resist digestion and are egested in the animal's faeces away from the parent plant, along with organic 'fertiliser'. Students sometimes confuse animal-eaten dispersal with germination inside the fruit or with animal-carried hooks.",
    difficulty: "core",
    hints: [
      "Think about why the fruit is sweet and colourful while the seeds inside have tough coats.",
      "Trace what happens to an indigestible seed after a bird or mammal eats the berry.",
    ],
    strategy: "Explain both attraction (fruit) and survival through the gut (tough seed)",
    guideRef: "Sexual Reproduction in Flowering Plants",
  },
  {
    id: "bio-reproduction-bm2-15",
    question:
      "Goosegrass and burdock fruits bear tiny hooks, whereas pea and gorse pods dry out and split suddenly. Which pair of seed dispersal methods do they represent?",
    options: [
      "Wind dispersal and water dispersal",
      "Animal-eaten dispersal and wind dispersal",
      "Animal-carried dispersal and self/explosive dispersal",
      "Water dispersal and animal-carried dispersal",
    ],
    answerIndex: 2,
    explanation:
      "Hooks on goosegrass and burdock fruits catch onto animal fur or bird feathers (animal-carried dispersal), while drying pea and gorse pods split abruptly to fling seeds outward (self or explosive dispersal). A common mistake is grouping hooked fruits with fleshy berries as animal-eaten dispersal.",
    difficulty: "core",
    hints: [
      "Ask what hooks physically grab onto as an animal brushes past the plant.",
      "Ask what force launches seeds out of a snapping dry pea pod.",
    ],
    strategy: "Distinguish animal-carried (hooks) from animal-eaten (fleshy) and explosive pods",
    guideRef: "Sexual Reproduction in Flowering Plants",
  },
  {
    id: "bio-reproduction-bm2-16",
    question:
      "Which structural combination makes a coconut fruit well adapted for seed dispersal by water?",
    options: [
      "A buoyant, waterproof outer fruit that floats to colonise distant shores",
      "A sweet, thin skin that dissolves quickly in seawater to release embryos",
      "Rows of sharp hooks on the shell that anchor onto swimming ocean fish",
      "Feathery surface hairs that catch sea breezes and lift the fruit airborne",
    ],
    answerIndex: 0,
    explanation:
      "Coconuts are dispersed by water because their fruit is buoyant enough to float and waterproof enough to keep the seed viable until it washes onto new shores. Picking hooks or hairs confuses water dispersal with animal-carried or wind dispersal adaptations.",
    difficulty: "core",
    hints: [
      "Think about two hazards a seed faces during a long ocean journey: sinking and soaking.",
      "Which two physical properties solve both hazards?",
    ],
    strategy: "Match physical properties to survival in water",
    guideRef: "Sexual Reproduction in Flowering Plants",
  },
  {
    id: "bio-reproduction-bm2-17",
    question:
      "Why is water essential during the initial stage of seed germination?",
    options: [
      "It supplies oxygen molecules directly to replace aerobic respiration in the embryo",
      "It enables green chlorophyll inside the dry seed coat to begin photosynthesis immediately",
      "It dissolves mineral ions from the air so the embryo does not need stored food",
      "It activates enzymes, acts as a metabolic medium, and swells the seed to split its coat",
    ],
    answerIndex: 3,
    explanation:
      "Water is required for germination because it activates digestive and respiratory enzymes, provides the liquid medium for metabolic reactions, and causes the seed to swell and split its tough seed coat. A common trap is thinking water is needed immediately for photosynthesis, even though a germinating seed has no green leaves yet.",
    difficulty: "core",
    hints: [
      "Remember that dry seeds are metabolically dormant and wrapped in a hard seed coat.",
      "What must happen to enzymes and the seed coat before the embryo can start growing?",
    ],
    strategy: "Recall the three specific functions of water in germination",
    guideRef: "Sexual Reproduction in Flowering Plants",
  },
  {
    id: "bio-reproduction-bm2-18",
    question:
      "Anthers in grass flowers hang outside on long flexible filaments, whereas anthers in buttercup flowers sit neatly inside the petals. What explains this contrast?",
    options: [
      "Grass anthers must reach down into the soil, whereas buttercup anthers trap rainwater",
      "Grass anthers are part of the female carpel, whereas buttercup anthers are accessory petals",
      "Grass anthers shed light pollen into the wind, whereas buttercup anthers brush pollen onto insects",
      "Grass anthers protect sticky pollen from gusts, whereas buttercup anthers drop pollen into air currents",
    ],
    answerIndex: 2,
    explanation:
      "Grass is wind-pollinated, so its large anthers dangle outside on long filaments to shake tiny, light pollen freely into wind currents; buttercup is insect-pollinated, so its anthers are positioned inside the flower to brush sticky pollen onto visiting insects. Swapping the two adaptations is a classic error when reading plant comparisons quickly.",
    difficulty: "challenge",
    hints: [
      "Identify which flower (grass or buttercup) is wind-pollinated and which is insect-pollinated.",
      "Consider where an anther should sit to contact wind currents versus a nectar-seeking insect.",
    ],
    strategy: "Contrast stamen positioning in wind- vs insect-pollinated flowers",
    guideRef: "Insect- vs Wind-Pollinated Flowers",
  },
  {
    id: "bio-reproduction-bm2-19",
    question:
      "A student places 25 mustard seeds into a boiling tube containing boiled, cooled water topped with a layer of oil, and keeps the tube at 22 °C. After a week, none germinate. What best explains this result?",
    options: [
      "Oil chemically destroys the starch food reserves inside every seed before enzymes act",
      "Boiling removed dissolved oxygen and the oil blocked air, preventing aerobic respiration",
      "Cooling the boiled water to 22 °C permanently denatured the embryo's respiratory enzymes",
      "The oil layer blocked sunlight needed by the seeds to carry out initial photosynthesis",
    ],
    answerIndex: 1,
    explanation:
      "Boiling drives dissolved oxygen out of the water and the surface oil layer prevents atmospheric oxygen from re-entering; without oxygen, the embryo cannot carry out aerobic respiration to release the ATP needed for growth. Students often mistakenly blame lack of light, forgetting that germination does not require light.",
    difficulty: "challenge",
    hints: [
      "Recall why biology experiments boil water and then seal the surface with oil.",
      "Check which of the three required germination conditions (water, oxygen, warmth) is missing here.",
      "Link that missing gas to the process supplying ATP to the embryo.",
    ],
    strategy: "Decode classic germination control setups (boiled water + oil = no oxygen)",
    guideRef: "Sexual Reproduction in Flowering Plants",
  },
  {
    id: "bio-reproduction-bm2-20",
    question:
      "A bean seed buried 4 cm underground in warm, moist, aerated soil germinates in total darkness and grows a shoot upward toward the surface. How does the embryo fuel this early growth?",
    options: [
      "By using its own stored food reserves broken down by enzymes and respired aerobically",
      "By absorbing sunlight filtered through soil particles to photosynthesise in its roots",
      "By taking in dissolved glucose directly from surrounding soil water through its coat",
      "By relying on anaerobic fermentation until water first reaches the buried seed coat",
    ],
    answerIndex: 0,
    explanation:
      "Germination does not require light because the embryo uses the seed's own stored food reserves, broken down by water-activated enzymes and respired aerobically to release ATP, until the shoot reaches light and green leaves can photosynthesise. A common misconception is assuming plants absorb food (glucose) from soil or need light before leaves emerge.",
    difficulty: "challenge",
    hints: [
      "Can photosynthesis happen underground in total darkness?",
      "Where does a seed store nutrients for the embryo before green leaves appear?",
    ],
    strategy: "Separate germination (stored food + respiration) from seedling growth (photosynthesis)",
    guideRef: "Sexual Reproduction in Flowering Plants",
  },
];

const p3Extra: MCQ[] = [
  {
    id: "bio-reproduction-bm3-11",
    question:
      "Which tube in the male reproductive system carries sperm from the testis towards the urethra?",
    options: [
      "The oviduct (Fallopian tube)",
      "The male urinary urethra",
      "The seminal vesicle gland",
      "The sperm duct (vas deferens)",
    ],
    answerIndex: 3,
    explanation:
      "The sperm duct (vas deferens) is the tube that transports sperm from each testis towards the urethra, where glandular fluids are added to form semen. Students sometimes confuse the sperm duct with the seminal vesicles (which secrete fluid rather than carrying sperm from the testis) or the urethra (the final shared passage out of the penis).",
    difficulty: "warmup",
    hints: [
      "Trace the pathway starting right at the testis where sperm are made.",
      "Look for the tube named after the cells it transports.",
    ],
    strategy: "Follow the male reproductive tract in anatomical order",
    guideRef: "Human Reproductive Systems",
  },
  {
    id: "bio-reproduction-bm3-12",
    question:
      "What is the primary function of the seminal vesicles and prostate gland in the male reproductive system?",
    options: [
      "They add fluids to sperm cells to form semen",
      "They produce haploid sperm cells by meiotic division",
      "They maintain the testes below normal core body temperature",
      "They store urine temporarily before release through the urethra",
    ],
    answerIndex: 0,
    explanation:
      "Accessory glands such as the seminal vesicles and prostate gland secrete fluids that mix with sperm to form semen. A common mistake is crediting these glands with producing sperm cells themselves, which is exclusively the job of the testes.",
    difficulty: "warmup",
    hints: [
      "Remember the difference between sperm (cells) and semen (sperm plus fluid).",
      "Which structures contribute the liquid component of semen?",
    ],
    strategy: "Distinguish sperm production (testes) from semen fluid secretion (glands)",
    guideRef: "Human Reproductive Systems",
  },
  {
    id: "bio-reproduction-bm3-13",
    question:
      "Which structure in the female reproductive system forms the lower entrance to the uterus?",
    options: [
      "The oviduct",
      "The cervix",
      "The ovary",
      "The amnion",
    ],
    answerIndex: 1,
    explanation:
      "The cervix is the narrow, muscular lower entrance separating the vagina from the cavity of the uterus, and it dilates during labour to let the baby pass through. Students frequently confuse the cervix with the vagina (the passage leading up to the cervix) or the oviduct (which leads from the ovary into the top of the uterus).",
    difficulty: "warmup",
    hints: [
      "Visualise the female reproductive system from bottom to top: vagina, entrance ring, uterus.",
      "Recall which ring of muscle dilates widely during childbirth.",
    ],
    strategy: "Locate each female reproductive structure along the tract",
    guideRef: "Human Reproductive Systems",
  },
  {
    id: "bio-reproduction-bm3-14",
    question:
      "Which statement accurately describes the role of the urethra in the human male?",
    options: [
      "It secretes testosterone directly into the bloodstream during puberty",
      "It carries sperm from the testis directly into the seminal vesicles",
      "It carries semen or urine out of the penis, but never simultaneously",
      "It produces digestive enzymes packaged inside the sperm acrosome",
    ],
    answerIndex: 2,
    explanation:
      "In males, the urethra runs through the penis and serves as the exit tube for both urine and semen, though a sphincter mechanism ensures the two are never discharged at the same time. A frequent mistake is confusing the urethra with the sperm duct, which carries sperm only and never urine.",
    difficulty: "core",
    hints: [
      "Think about which two bodily fluids exit through the penis.",
      "Consider whether those two fluids leave at the same instant or separately.",
    ],
    strategy: "Differentiate the sperm duct from the shared urethra",
    guideRef: "Human Reproductive Systems",
  },
  {
    id: "bio-reproduction-bm3-15",
    question:
      "An unfertilised egg cell has no tail and cannot swim on its own. How is it moved along the oviduct towards the uterus?",
    options: [
      "Strong downward gravity pulls it straight through the smooth tube",
      "High blood pressure inside the oviduct flushes it toward the cervix",
      "Digestive enzymes secreted by the ovary dissolve a path ahead of it",
      "Ciliated cells lining the oviduct waft the egg gently along the tube",
    ],
    answerIndex: 3,
    explanation:
      "The oviduct (Fallopian tube) has a ciliated lining whose tiny hair-like cilia beat rhythmically to waft the non-motile egg from the ovary towards the uterus. Students sometimes mistakenly think the egg swims like a sperm or moves purely by gravity.",
    difficulty: "core",
    hints: [
      "Recall the specialised epithelial cells lining the inside wall of the oviduct.",
      "How do microscopic hair-like structures move mucus or an egg along a tube?",
    ],
    strategy: "Link ciliated lining of the oviduct to passive egg transport",
    guideRef: "Human Reproductive Systems",
  },
  {
    id: "bio-reproduction-bm3-16",
    question:
      "Which pair of functions is carried out by the human ovaries?",
    options: [
      "Producing eggs by meiosis and secreting oestrogen and progesterone",
      "Producing eggs by mitosis and serving as the site of implantation",
      "Secreting FSH and LH while transporting embryos to the cervix",
      "Storing male gametes after intercourse and forming the placenta",
    ],
    answerIndex: 0,
    explanation:
      "Ovaries produce haploid egg cells (ova) by meiosis and secrete the female sex hormones oestrogen and progesterone. A classic exam trap is claiming the ovaries secrete FSH and LH — those two hormones are actually released by the pituitary gland in the brain.",
    difficulty: "core",
    hints: [
      "Identify both the gamete function and the endocrine (hormone) function of the ovaries.",
      "Double-check which hormones come from the ovary versus the pituitary gland.",
    ],
    strategy: "Separate ovarian hormones (oestrogen, progesterone) from pituitary hormones (FSH, LH)",
    guideRef: "Human Reproductive Systems",
  },
  {
    id: "bio-reproduction-bm3-17",
    question:
      "Approximately how long after fertilisation in the oviduct does the human embryo normally implant into the uterine lining?",
    options: [
      "Within 1 to 2 hours of fertilisation",
      "About 1 to 2 days after fertilisation",
      "About 6 to 10 days after fertilisation",
      "About 28 to 30 days after fertilisation",
    ],
    answerIndex: 2,
    explanation:
      "After fertilisation in the oviduct, the zygote divides repeatedly by mitosis as it travels towards the uterus, forming a ball of cells (embryo) that implants into the endometrium about 6–10 days after fertilisation. Choosing 1–2 hours overlooks the time needed for journeying down the oviduct and mitotic cell divisions.",
    difficulty: "core",
    hints: [
      "Remember the embryo must travel down the oviduct and divide into a ball of cells before implanting.",
      "Think of a timeframe lasting roughly one week, not a couple of hours or a whole month.",
    ],
    strategy: "Anchor implantation timing (~6–10 days post-fertilisation)",
    guideRef: "Human Reproductive Systems",
  },
  {
    id: "bio-reproduction-bm3-18",
    question:
      "How many chromosomes are contained in the nucleus of a normal human egg cell, and which type of cell division forms it?",
    options: [
      "46 chromosomes, formed by mitosis",
      "46 chromosomes, formed by meiosis",
      "23 chromosomes, formed by mitosis",
      "23 chromosomes, formed by meiosis",
    ],
    answerIndex: 3,
    explanation:
      "Human gametes (sperm and egg cells) are haploid, containing 23 chromosomes — half the diploid body-cell number of 46 — and are produced by meiosis in the testes and ovaries. A common trap is mixing up mitosis (which preserves 46 chromosomes) with meiosis (which halves the chromosome number to 23).",
    difficulty: "core",
    hints: [
      "Check whether a gamete is haploid (half set) or diploid (full set).",
      "Recall which type of cell division halves the chromosome number when forming gametes.",
    ],
    strategy: "Match haploid (23) specifically with meiosis",
    guideRef: "Human Reproductive Systems",
  },
  {
    id: "bio-reproduction-bm3-19",
    question:
      "A rare genetic condition prevents the flagellum of a man's sperm cells from beating normally, even though their acrosomes, mitochondria, and nuclei are completely normal. Which step of reproduction is directly prevented?",
    options: [
      "Propelling the sperm through fluid along the female tract to reach the egg",
      "Releasing digestive enzymes to penetrate the jelly coat around the egg",
      "Carrying out aerobic respiration to release ATP inside the midpiece",
      "Restoring the diploid number of 46 chromosomes when the nuclei fuse",
    ],
    answerIndex: 0,
    explanation:
      "The long tail (flagellum) provides propulsion so sperm can swim through fluid in the female reproductive tract to reach the egg in the oviduct; if the flagellum cannot beat, sperm remain immobile even with working mitochondria and acrosomes. Confusing flagellum motility with ATP production (mitochondria) or egg penetration (acrosome) is a common trap.",
    difficulty: "challenge",
    hints: [
      "Recall the exact specialised role of the sperm's tail (flagellum).",
      "Note that the question states the mitochondria, acrosome, and nucleus are all working properly.",
    ],
    strategy: "Isolate one sperm adaptation (flagellum → propulsion) from the other three",
    guideRef: "Human Reproductive Systems",
  },
  {
    id: "bio-reproduction-bm3-20",
    question:
      "As a newly formed human zygote travels along the oviduct towards the uterus, it divides repeatedly to form an embryo. Which type of division occurs and what is the chromosome number of each cell?",
    options: [
      "Meiosis, producing haploid cells with 23 chromosomes each",
      "Mitosis, producing diploid cells with 46 chromosomes each",
      "Meiosis, producing diploid cells with 46 chromosomes each",
      "Mitosis, producing haploid cells with 23 chromosomes each",
    ],
    answerIndex: 1,
    explanation:
      "Once two haploid gametes fuse to form a diploid zygote (46 chromosomes), all subsequent growth divisions producing the ball of cells (embryo) occur by mitosis, maintaining 46 chromosomes in every cell. Students often confuse gamete formation (meiosis) with embryo growth (mitosis).",
    difficulty: "challenge",
    hints: [
      "First confirm the chromosome number of the diploid zygote formed at fertilisation.",
      "Now ask which cell division grows a body or embryo while keeping the chromosome number constant.",
    ],
    strategy: "Distinguish meiosis (gamete formation) from mitosis (zygote → embryo growth)",
    guideRef: "Human Reproductive Systems",
  },
];

const p4Extra: MCQ[] = [
  {
    id: "bio-reproduction-bm4-11",
    question:
      "During approximately which days of a typical 28-day menstrual cycle does menstruation (shedding of the endometrium) take place?",
    options: [
      "Days 6 to 13",
      "Days 1 to 5",
      "Days 14 to 18",
      "Days 22 to 28",
    ],
    answerIndex: 1,
    explanation:
      "Menstruation — when the thickened uterine lining (endometrium) breaks down and is shed with blood loss — marks the start of the cycle, occurring approximately on days 1 to 5. Students sometimes mistakenly place menstruation at days 22 to 28, forgetting that day 1 is defined as the first day of bleeding.",
    difficulty: "warmup",
    hints: [
      "Remember how biologists define Day 1 of the menstrual cycle.",
      "Distinguish shedding the lining from repairing it (days 6–13) and maintaining it (days 15–28).",
    ],
    strategy: "Anchor the four phases of the 28-day cycle to day ranges",
    guideRef: "The Menstrual Cycle, Pregnancy and the Placenta",
  },
  {
    id: "bio-reproduction-bm4-12",
    question:
      "Which structure physically links the developing fetus to the placenta and carries fetal blood vessels back and forth?",
    options: [
      "The oviduct",
      "The amniotic sac",
      "The sperm duct",
      "The umbilical cord",
    ],
    answerIndex: 3,
    explanation:
      "The umbilical cord connects the fetus directly to the placenta and contains blood vessels that transport fetal blood to the placenta for gas and nutrient exchange and return it to the fetus. A common error is confusing the umbilical cord with the amniotic sac (which holds protective amniotic fluid).",
    difficulty: "warmup",
    hints: [
      "Think of the flexible cord cut and tied shortly after a baby is born.",
      "Which structure specifically houses the fetus's connecting blood vessels?",
    ],
    strategy: "Distinguish placenta, umbilical cord, and amniotic sac",
    guideRef: "The Menstrual Cycle, Pregnancy and the Placenta",
  },
  {
    id: "bio-reproduction-bm4-13",
    question:
      "During days 15 to 28 of the menstrual cycle, which hormone is secreted by the corpus luteum to maintain the thickened uterine lining?",
    options: [
      "Progesterone",
      "Testosterone",
      "Follicle-stimulating hormone (FSH)",
      "Oxytocin",
    ],
    answerIndex: 0,
    explanation:
      "After ovulation, the empty follicle forms the corpus luteum, which secretes progesterone to maintain the thickened endometrium, ready for possible implantation. A frequent trap is confusing progesterone with oestrogen (which repairs and thickens the lining in days 6–13) or with FSH (which comes from the pituitary to mature follicles).",
    difficulty: "core",
    hints: [
      "Recall which hormone maintains the lining in the second half of the cycle.",
      "Eliminate pituitary hormones and male sex hormones.",
    ],
    strategy: "Link corpus luteum → progesterone → lining maintenance (days 15–28)",
    guideRef: "The Menstrual Cycle, Pregnancy and the Placenta",
  },
  {
    id: "bio-reproduction-bm4-14",
    question:
      "A developing fetus needs respiratory reactants, building blocks for new proteins, and early immune defence delivered through the placenta. Which group of substances moves from maternal blood into fetal blood?",
    options: [
      "Carbon dioxide, urea, glucose, and water",
      "Oxygen, urea, amino acids, and antibodies",
      "Oxygen, glucose, amino acids, and antibodies",
      "Carbon dioxide, oxygen, minerals, and urea",
    ],
    answerIndex: 2,
    explanation:
      "Useful substances — oxygen, glucose, amino acids, water, minerals, vitamins, and maternal antibodies — cross from mother to fetus across the placenta, whereas metabolic wastes (carbon dioxide and urea) cross in the opposite direction. Any option containing carbon dioxide or urea describes fetal waste rather than maternal supply.",
    difficulty: "core",
    hints: [
      "Think about what a growing, respiring fetus needs to receive versus what it must get rid of.",
      "Eliminate any choice that includes metabolic waste products such as carbon dioxide or urea.",
    ],
    strategy: "Sort placental substances strictly into mother → fetus vs fetus → mother",
    guideRef: "The Menstrual Cycle, Pregnancy and the Placenta",
  },
  {
    id: "bio-reproduction-bm4-15",
    question:
      "Extension (beyond 4BI1): As part of antenatal care, pregnant women are specifically advised to take sufficient folic acid. What is the key benefit of folic acid for the developing fetus?",
    options: [
      "It reduces the risk of neural-tube and spinal-cord defects",
      "It provides structural mineral hardness for fetal bones and teeth",
      "It forms the oxygen-carrying haemoglobin inside fetal red blood cells",
      "It blocks harmful chemicals in tobacco smoke from crossing the placenta",
    ],
    answerIndex: 0,
    explanation:
      "Adequate folic acid during pregnancy reduces the risk of neural-tube and spinal-cord defects in the fetus. Students frequently mix up the three core antenatal nutrients: calcium is needed for bones and teeth, iron is needed for haemoglobin, and folic acid protects spinal-cord development.",
    difficulty: "core",
    hints: [
      "Recall the three key antenatal nutrients listed in the guide: iron, calcium, and folic acid.",
      "Match calcium to bones/teeth and iron to haemoglobin — what remains for folic acid?",
    ],
    strategy: "Match each antenatal nutrient to its exact physiological role",
    guideRef: "The Menstrual Cycle, Pregnancy and the Placenta",
  },
  {
    id: "bio-reproduction-bm4-16",
    question:
      "Extension (beyond 4BI1): At the end of pregnancy, what hormonal change triggers labour and strong rhythmic contractions of the muscular uterine wall?",
    options: [
      "FSH surges sharply while oestrogen drops suddenly to zero",
      "Progesterone rises sharply while pituitary LH halts uterine movement",
      "Testosterone increases rapidly while the corpus luteum reforms",
      "Progesterone levels fall and oxytocin stimulates uterine contractions",
    ],
    answerIndex: 3,
    explanation:
      "At the end of gestation, progesterone levels fall, removing its calming hold on the uterus, and together with the hormone oxytocin this triggers rhythmic, increasingly strong contractions of the muscular uterine wall during labour. A common misconception is thinking progesterone rises at birth rather than falling.",
    difficulty: "core",
    hints: [
      "During pregnancy, high progesterone keeps the uterine lining stable and quiet.",
      "Ask whether progesterone must rise or fall for birth to begin, and recall the contraction hormone.",
    ],
    strategy: "Recall the birth trigger: falling progesterone + oxytocin",
    guideRef: "The Menstrual Cycle, Pregnancy and the Placenta",
  },
  {
    id: "bio-reproduction-bm4-17",
    question:
      "Extension (beyond 4BI1): How does a vasectomy (male surgical sterilisation) act as a usually permanent method of contraception?",
    options: [
      "Both testes are removed so testosterone and sperm can never be produced",
      "Both sperm ducts are cut and tied so sperm cannot travel to the urethra",
      "The urethra is permanently sealed so semen and urine cannot leave the penis",
      "Hormone implants stop pituitary FSH so sperm cells lose their flagella",
    ],
    answerIndex: 1,
    explanation:
      "In a vasectomy, the sperm ducts (vas deferens) are cut and tied so sperm produced in the testes cannot reach the urethra to be ejaculated; semen still contains fluid from accessory glands, and testosterone production continues normally. Students often mistakenly believe vasectomy removes the testes or blocks the urethra.",
    difficulty: "core",
    hints: [
      "Recall which specific paired tubes carry sperm from the testes towards the urethra.",
      "Remember that urine flow through the urethra and testosterone release from the testes are unaffected.",
    ],
    strategy: "Distinguish cutting sperm ducts (vasectomy) from removing testes or blocking the urethra",
    guideRef: "Sex Hormones and Sexually Transmitted Infections",
  },
  {
    id: "bio-reproduction-bm4-18",
    question:
      "A woman struggles to conceive because her pituitary gland secretes too little FSH. Which hormone treatment can directly increase her fertility, and how does it work?",
    options: [
      "Progesterone tablets to inhibit pituitary hormones and keep follicles dormant",
      "Testosterone injections to stimulate the ovaries to divide eggs by mitosis",
      "Fertility drugs containing FSH and LH to mature follicles and trigger ovulation",
      "Spermicide gels placed in the vagina to guide sperm faster into the oviduct",
    ],
    answerIndex: 2,
    explanation:
      "Fertility drugs containing FSH (and LH) replace the missing pituitary stimulation, causing follicles in the ovary to mature and triggering ovulation so an egg is available for fertilisation. A common trap is confusing fertility drugs (FSH/LH, which promote ovulation) with hormonal contraceptives (oestrogen/progesterone, which suppress ovulation).",
    difficulty: "challenge",
    hints: [
      "Identify which hormones stimulate follicle maturation and egg release.",
      "Be careful not to pick the hormones used in the contraceptive pill to stop ovulation.",
    ],
    strategy: "Contrast fertility hormones (FSH/LH) with contraceptive hormones (oestrogen/progesterone)",
    guideRef: "Sex Hormones and Sexually Transmitted Infections",
  },
  {
    id: "bio-reproduction-bm4-19",
    question:
      "Extension (beyond 4BI1): Which statement accurately describes the effect of antiretroviral therapy (ART) in a person living with HIV?",
    options: [
      "It permanently cures HIV within a few weeks by eliminating every retrovirus particle",
      "It acts as a preventive vaccine stopping HIV from ever infecting T-helper lymphocytes",
      "It replaces destroyed T-helper lymphocytes by stimulating rapid red blood cell growth",
      "It suppresses HIV to undetectable levels, preventing transmission and progression to AIDS",
    ],
    answerIndex: 3,
    explanation:
      "Antiretroviral therapy (ART) does not cure HIV, but when taken consistently it suppresses the virus to undetectable levels, stopping progression to AIDS and preventing transmission (including from mother to child during pregnancy). A frequent misconception is assuming ART cures HIV completely or works like an antibiotic.",
    difficulty: "challenge",
    hints: [
      "Check whether ART is currently a permanent cure or a long-term viral suppression treatment.",
      "Recall the two major benefits of keeping HIV viral load undetectable.",
    ],
    strategy: "Distinguish viral suppression (ART) from a permanent cure or vaccine",
    guideRef: "Sex Hormones and Sexually Transmitted Infections",
  },
  {
    id: "bio-reproduction-bm4-20",
    question:
      "Inside the placenta, maternal blood and fetal blood flow very close together without ever mixing. How do substances move between the two circulations, and what structural feature maximises the exchange area?",
    options: [
      "By diffusion and active transport across membranes folded into numerous villi",
      "By direct mixing through open capillaries lined with tough muscular rings",
      "By rhythmic beating of ciliated cells sweeping blood cells across the amnion",
      "By osmosis of whole red blood cells moving freely through wide umbilical pores",
    ],
    answerIndex: 0,
    explanation:
      "Maternal and fetal blood supplies stay separate; dissolved nutrients, gases, and wastes cross the thin placental membranes by diffusion and active transport, while finger-like villi provide a vast surface area for rapid exchange. A classic exam misconception is thinking maternal blood physically flows into the fetus's blood vessels.",
    difficulty: "challenge",
    hints: [
      "Recall the two transport mechanisms across placental membranes mentioned in the guide.",
      "Name the finger-like projections that hugely expand the placenta's surface area.",
    ],
    strategy: "Combine non-mixing blood rule with villi surface area and diffusion/active transport",
    guideRef: "The Menstrual Cycle, Pregnancy and the Placenta",
  },
];

const extraPapers: Paper<MCQ>[] = [
  {
    id: "bio-reproduction-bankmcq-5",
    title: "Question Bank — MCQ Paper 5",
    description:
      "Mixed plant and human reproduction: asexual modes, puberty hormones, menstrual feedback, birth, IVF, and calculations.",
    questions: [
      {
        id: "bio-reproduction-bm5-01",
        question:
          "Yeast cells can reproduce asexually by forming a small outgrowth on the parent cell that separates into a genetically identical daughter cell. What is this process called?",
        options: [
          "Binary fission",
          "Cross-pollination",
          "Budding",
          "Fertilisation",
        ],
        answerIndex: 2,
        explanation:
          "Yeast reproduces asexually by budding, where a small bud grows out from the parent cell and pinches off as a clone. Students often confuse budding in yeast with binary fission, which is the equal splitting into two cells characteristic of bacteria.",
        difficulty: "warmup",
        hints: [
          "Think of the specific asexual method associated with single-celled yeast.",
          "Notice the clue: a 'small outgrowth' rather than splitting evenly down the middle.",
        ],
        strategy: "Distinguish budding (yeast) from binary fission (bacteria)",
        guideRef: "Asexual vs Sexual Reproduction",
      },
      {
        id: "bio-reproduction-bm5-02",
        question:
          "Extension (beyond 4BI1): Approximately how long does human gestation (pregnancy) normally last?",
        options: [
          "About 40 weeks (9 months)",
          "About 28 days (4 weeks)",
          "About 14 weeks (3.5 months)",
          "About 60 weeks (14 months)",
        ],
        answerIndex: 0,
        explanation:
          "Human gestation lasts approximately 40 weeks (around 9 months), during which the fertilised egg develops into a fully formed fetus ready for birth. A common slip is confusing the 28-day menstrual cycle length with human gestation.",
        difficulty: "warmup",
        hints: [
          "Convert the familiar number of months of human pregnancy into weeks.",
          "Make sure you do not confuse gestation length with menstrual cycle length.",
        ],
        strategy: "Recall standard human gestation duration (40 weeks / 9 months)",
        guideRef: "The Menstrual Cycle, Pregnancy and the Placenta",
      },
      {
        id: "bio-reproduction-bm5-03",
        question:
          "Which hormone produced by the testes stimulates sperm production and causes male secondary sexual characteristics at puberty?",
        options: [
          "Oestrogen",
          "Progesterone",
          "Luteinising hormone (LH)",
          "Testosterone",
        ],
        answerIndex: 3,
        explanation:
          "Testosterone is secreted by the testes; it stimulates sperm production and triggers male secondary sexual characteristics such as a deeper voice, facial and body hair, and muscle development. Oestrogen and progesterone are female ovarian hormones, while LH comes from the pituitary gland.",
        difficulty: "warmup",
        hints: [
          "Focus on the hormone made specifically inside the testes.",
          "Eliminate female sex hormones and pituitary hormones.",
        ],
        strategy: "Match testes → testosterone → sperm production and male puberty",
        guideRef: "Sex Hormones and Sexually Transmitted Infections",
      },
      {
        id: "bio-reproduction-bm5-04",
        question:
          "Extension (beyond 4BI1): How does the causative pathogen of the sexually transmitted infection gonorrhoea differ from that of HIV/AIDS?",
        options: [
          "Gonorrhoea is caused by a retrovirus, whereas HIV/AIDS is caused by a bacterium",
          "Gonorrhoea is caused by a bacterium, whereas HIV/AIDS is caused by a retrovirus",
          "Gonorrhoea is caused by a fungus, whereas HIV/AIDS is caused by a bacterium",
          "Gonorrhoea is caused by a lymphocyte, whereas HIV/AIDS is caused by a fungus",
        ],
        answerIndex: 1,
        explanation:
          "Gonorrhoea is an example of a bacterial STI, whereas AIDS is caused by HIV (Human Immunodeficiency Virus), which is a retrovirus. Swapping bacterial and viral STI examples is a common recall error in exam questions.",
        difficulty: "warmup",
        hints: [
          "Look closely at the full name of HIV: Human Immunodeficiency Virus.",
          "Recall what type of microbe causes gonorrhoea.",
        ],
        strategy: "Classify STI pathogens accurately (gonorrhoea = bacterium, HIV = retrovirus)",
        guideRef: "Sex Hormones and Sexually Transmitted Infections",
      },
      {
        id: "bio-reproduction-bm5-05",
        question:
          "Which set of puberty changes in females is triggered by oestrogen?",
        options: [
          "Breast development, widening of the hips, and onset of the menstrual cycle",
          "Deepening of the voice, facial beard growth, and rapid sperm production",
          "Contraction of the uterus, dilation of the cervix, and expulsion of the placenta",
          "Maturation of ovarian follicles, corpus luteum breakdown, and fall in LH",
        ],
        answerIndex: 0,
        explanation:
          "Oestrogen secreted by the ovaries triggers the changes of female puberty: breast development, widening of the hips, pubic and underarm hair, growth of the ovaries and uterus, and the start of the menstrual cycle. Deepening voice and facial hair are testosterone-driven male traits, while uterine contractions and cervix dilation belong to labour.",
        difficulty: "core",
        hints: [
          "Separate female puberty traits from male puberty traits and from events of childbirth.",
          "Recall which hormone drives female secondary sexual characteristics.",
        ],
        strategy: "Distinguish oestrogen-driven female puberty traits from testosterone traits",
        guideRef: "The Menstrual Cycle, Pregnancy and the Placenta",
      },
      {
        id: "bio-reproduction-bm5-06",
        question:
          "Extension (beyond 4BI1): What normally happens immediately after the baby has been pushed out through the cervix and vagina during birth?",
        options: [
          "The amniotic sac reforms around the cervix to begin a new menstrual cycle",
          "Progesterone surges rapidly to keep the placenta permanently attached to the uterus",
          "The umbilical cord is cut and tied, and the placenta is expelled as the afterbirth",
          "The ovaries immediately release a surge of oxytocin to seal the oviducts shut",
        ],
        answerIndex: 2,
        explanation:
          "After the baby is delivered, the umbilical cord is cut and tied, and further uterine contractions expel the placenta from the uterus as the afterbirth. Students sometimes mistakenly think the placenta remains permanently in the uterus or is shed before the baby is born.",
        difficulty: "core",
        hints: [
          "Think about the final stage of birth once the baby is outside the mother's body.",
          "What is the biological term for the expelled placenta?",
        ],
        strategy: "Sequence the stages of labour through to delivery of the afterbirth",
        guideRef: "The Menstrual Cycle, Pregnancy and the Placenta",
      },
      {
        id: "bio-reproduction-bm5-07",
        question:
          "During antenatal care, why should a pregnant woman's diet be rich in both iron and calcium?",
        options: [
          "Iron prevents neural-tube defects, while calcium carries oxygen in maternal blood",
          "Iron is needed to make haemoglobin, while calcium is needed for fetal bones and teeth",
          "Iron builds strong fetal bones and teeth, while calcium prevents spinal-cord defects",
          "Iron triggers oxytocin release at birth, while calcium dissolves urea across the placenta",
        ],
        answerIndex: 1,
        explanation:
          "Iron is required to produce haemoglobin for transporting oxygen in both mother and fetus, while calcium is needed to build strong fetal bones and teeth. A common exam trap is swapping iron, calcium, and folic acid (which reduces the risk of neural-tube and spinal-cord defects).",
        difficulty: "core",
        hints: [
          "Recall which mineral sits inside haemoglobin molecules in red blood cells.",
          "Recall which mineral gives hardness to developing bones and teeth.",
        ],
        strategy: "Pair iron → haemoglobin and calcium → bones and teeth",
        guideRef: "The Menstrual Cycle, Pregnancy and the Placenta",
      },
      {
        id: "bio-reproduction-bm5-08",
        question:
          "Maternal antibodies cross the placenta into the fetal blood during pregnancy. How does this transfer benefit the newborn baby?",
        options: [
          "It supplies extra amino acids and glucose for rapid aerobic respiration after birth",
          "It prevents maternal and fetal blood from mixing inside the umbilical vessels",
          "It stimulates the baby's ovaries or testes to secrete sex hormones immediately",
          "It gives the baby passive immunity that helps protect against infections early in life",
        ],
        answerIndex: 3,
        explanation:
          "Antibodies made by the mother pass across the placenta to the fetus, providing passive immunity that helps protect the newborn against pathogens while its own immune system develops. Students sometimes confuse antibodies with nutrients like glucose or amino acids.",
        difficulty: "core",
        hints: [
          "Recall the biological role of antibodies in the immune system.",
          "Think about the name for immunity received ready-made from another individual.",
        ],
        strategy: "Connect placental antibody transfer to passive immunity",
        guideRef: "The Menstrual Cycle, Pregnancy and the Placenta",
      },
      {
        id: "bio-reproduction-bm5-09",
        question:
          "Around day 13 of the menstrual cycle, what hormonal signal causes the sudden LH surge from the pituitary gland?",
        options: [
          "High levels of oestrogen from the ovary feeding back positively on the pituitary",
          "High levels of progesterone from the placenta inhibiting the uterine lining",
          "A sudden drop in FSH to zero caused by shedding of the endometrium",
          "A sharp rise in oxytocin released as the cervix begins to widen",
        ],
        answerIndex: 0,
        explanation:
          "As the follicle matures during the first half of the cycle, rising oestrogen eventually reaches a high level that exerts positive feedback on the pituitary gland, triggering the sharp LH surge that causes ovulation on day 14. A common misconception is attributing the LH surge to progesterone, which actually inhibits LH.",
        difficulty: "core",
        hints: [
          "Identify which ovarian hormone rises steadily during days 6 to 13 before ovulation.",
          "Recall how high levels of that hormone feed back on the pituitary around day 13.",
        ],
        strategy: "Trace pre-ovulation positive feedback: high oestrogen → LH surge",
        guideRef: "The Menstrual Cycle, Pregnancy and the Placenta",
      },
      {
        id: "bio-reproduction-bm5-10",
        question:
          "If the egg released on day 14 is NOT fertilised, what hormonal event directly causes menstruation to begin at the end of the cycle?",
        options: [
          "Oestrogen spikes abruptly, forcing the thickened endometrium to detach immediately",
          "Pituitary LH surges a second time, dissolving the blood vessels in the uterine wall",
          "FSH binds to the uterine muscle and pushes the lining out through the cervix",
          "Progesterone levels fall as the corpus luteum breaks down, so the lining breaks down",
        ],
        answerIndex: 3,
        explanation:
          "Progesterone maintains the thickened uterine lining during days 15–28; if fertilisation does not take place, the corpus luteum breaks down, progesterone levels fall, and the endometrium can no longer be maintained, so it breaks down and is shed as menstruation. Confusing falling progesterone with an LH or oestrogen surge is a frequent mistake.",
        difficulty: "core",
        hints: [
          "Recall which hormone maintains the thickened uterine lining after ovulation.",
          "Ask what happens to the endometrium when that maintaining hormone drops.",
        ],
        strategy: "Link corpus luteum breakdown → progesterone drop → menstruation",
        guideRef: "The Menstrual Cycle, Pregnancy and the Placenta",
      },
      {
        id: "bio-reproduction-bm5-11",
        question:
          "A botanist inspects a wild plant that has tiny green petals, no scent, no nectar, and anthers dangling on long filaments. Which plant pair shares this same pollination strategy?",
        options: [
          "Buttercup and clover",
          "Grass and hazel",
          "Buttercup and grass",
          "Clover and hazel",
        ],
        answerIndex: 1,
        explanation:
          "Tiny dull or green petals, absence of scent and nectar, and exposed hanging anthers are classic adaptations for wind pollination, exemplified by grass and hazel. Buttercup and clover are insect-pollinated flowers with bright petals, scent, and nectar.",
        difficulty: "core",
        hints: [
          "First diagnose whether the described plant is wind-pollinated or insect-pollinated.",
          "Match that pollination vector to the correct pair of example plants.",
        ],
        strategy: "Diagnose pollination vector first, then match plant examples",
        guideRef: "Insect- vs Wind-Pollinated Flowers",
      },
      {
        id: "bio-reproduction-bm5-12",
        question:
          "During fertilisation in a flowering plant, which two structures fuse inside the ovule to form the zygote?",
        options: [
          "The entire pollen grain and the sticky surface of the stigma",
          "The wall of the pollen tube and the outer wall of the ovary",
          "The male gamete nucleus from the pollen and the egg cell inside the ovule",
          "The filament tip from the stamen and the style tissue inside the carpel",
        ],
        answerIndex: 2,
        explanation:
          "Plant fertilisation occurs inside the ovule when the male nucleus that travelled down the pollen tube fuses with the female gamete (egg cell), forming a zygote. A common exam error is describing whole pollen grains fusing with the stigma — landing on the stigma is pollination, not fertilisation.",
        difficulty: "core",
        hints: [
          "Keep pollination (pollen landing on stigma) separate from fertilisation (gamete fusion).",
          "Focus on what travels down the pollen tube and what waits inside the ovule.",
        ],
        strategy: "Pinpoint gamete nuclear fusion inside the ovule",
        guideRef: "Sexual Reproduction in Flowering Plants",
      },
      {
        id: "bio-reproduction-bm5-13",
        question:
          "Why does a human egg cell contain a large volume of nutrient-rich cytoplasm compared with a sperm cell?",
        options: [
          "To power a long flagellum so the egg can swim rapidly up the oviduct",
          "To produce enough digestive acrosome enzymes to dissolve the uterine wall",
          "To store 46 pairs of diploid chromosomes before fertilisation takes place",
          "To nourish early embryo cell divisions before implantation in the uterus",
        ],
        answerIndex: 3,
        explanation:
          "The egg's large cytoplasm is packed with food reserves (yolk) that supply energy and nutrients to support the dividing zygote and early embryo during its journey down the oviduct before implantation and placental attachment. Sperm, by contrast, shed excess cytoplasm to stay streamlined for swimming.",
        difficulty: "core",
        hints: [
          "Think about how the early embryo gets nutrients during the 6–10 days before implantation.",
          "Remember that the placenta has not formed yet when fertilisation happens in the oviduct.",
        ],
        strategy: "Link egg yolk/cytoplasm reserves to pre-implantation nutrition",
        guideRef: "Human Reproductive Systems",
      },
      {
        id: "bio-reproduction-bm5-14",
        question:
          "During in-vitro fertilisation (IVF), why is a woman given doses of FSH and LH before eggs are collected from her ovaries?",
        options: [
          "To stimulate her ovaries to mature several eggs ready for fertilisation outside the body",
          "To stop ovulation completely so sperm can fertilise eggs inside the amniotic sac",
          "To thicken the jelly coat around unfertilised eggs so multiple sperm can enter",
          "To shrink the endometrium so embryos remain floating inside the oviducts",
        ],
        answerIndex: 0,
        explanation:
          "In IVF, FSH and LH are administered so the woman's ovaries mature several eggs at once; the eggs are collected and fertilised by sperm outside the body, and one or more resulting embryos are then placed into her uterus. Students often confuse IVF hormone stimulation (FSH/LH) with hormonal contraception (oestrogen/progesterone).",
        difficulty: "core",
        hints: [
          "Recall the first step needed before laboratory fertilisation can happen in IVF.",
          "What do FSH and LH normally stimulate inside the ovaries?",
        ],
        strategy: "Sequence the hormone-stimulation step in IVF",
        guideRef: "Sex Hormones and Sexually Transmitted Infections",
      },
      {
        id: "bio-reproduction-bm5-15",
        question:
          "A woman has a regular 35-day menstrual cycle, and her post-ovulation phase lasts about 14 days before the next period starts. On approximately which day of her cycle does ovulation occur?",
        options: [
          "Day 14",
          "Day 17",
          "Day 21",
          "Day 28",
        ],
        answerIndex: 2,
        explanation:
          "Because ovulation takes place roughly 14 days before the start of the next period, in a 35-day cycle it occurs around 35 − 14 = day 21. A very common trap is memorising 'day 14' as fixed for every cycle, or simply dividing the total cycle length in half (35 ÷ 2 ≈ 17.5).",
        difficulty: "challenge",
        hints: [
          "Do not assume ovulation always falls on day 14 when the total cycle is longer than 28 days.",
          "Count backwards 14 days from the end of a 35-day cycle.",
          "Calculate 35 − 14.",
        ],
        strategy: "Use ovulation day ≈ cycle length − 14 days",
        guideRef: "The Menstrual Cycle, Pregnancy and the Placenta",
      },
      {
        id: "bio-reproduction-bm5-16",
        question:
          "Which structural feature of the placenta directly shortens the diffusion distance for oxygen and glucose passing from mother to fetus?",
        options: [
          "Large finger-like villi projecting deep into the uterine wall",
          "Very thin walls separating the mother's blood from the fetus's blood",
          "A tough, waterproof amniotic membrane filled with shock-absorbing fluid",
          "Thick muscular bands contracting rhythmically along the umbilical cord",
        ],
        answerIndex: 1,
        explanation:
          "Thin placental walls minimise the diffusion distance between the mother's blood and the fetus's blood, increasing the rate of exchange. A classic exam slip is mixing up the three exchange adaptations: villi maximise surface area, thin walls shorten diffusion distance, and a rich blood supply on both sides maintains concentration gradients.",
        difficulty: "challenge",
        hints: [
          "Read the exact physical factor named in the question: 'diffusion distance'.",
          "Separate the feature that increases surface area from the feature that shortens distance.",
        ],
        strategy: "Match each diffusion variable (area vs distance vs gradient) to its exact placental feature",
        guideRef: "The Menstrual Cycle, Pregnancy and the Placenta",
      },
      {
        id: "bio-reproduction-bm5-17",
        question:
          "A gardener tests germination of two seed batches under identical warm, moist, aerated conditions. In Batch 1, 36 out of 45 seeds germinate; in Batch 2, 24 out of 40 seeds germinate. How do their percentage germinations compare?",
        options: [
          "Batch 1 is 80% and Batch 2 is 60%, so Batch 1 is 20 percentage points higher",
          "Batch 1 is 72% and Batch 2 is 60%, so Batch 1 is 12 percentage points higher",
          "Batch 1 is 80% and Batch 2 is 64%, so Batch 1 is 16 percentage points higher",
          "Batch 1 is 36% and Batch 2 is 24%, so Batch 1 is 12 percentage points higher",
        ],
        answerIndex: 0,
        explanation:
          "Percentage germination equals (number germinated ÷ total seeds) × 100. For Batch 1, (36 ÷ 45) × 100 = 80%; for Batch 2, (24 ÷ 40) × 100 = 60%, giving a difference of 20 percentage points. A frequent trap is treating the raw count (36 and 24) as percentages or dividing by 50 instead of the actual batch size.",
        difficulty: "challenge",
        hints: [
          "Use percentage germination = (germinated ÷ total seeds) × 100 for each batch separately.",
          "Simplify 36/45 to 4/5 and 24/40 to 3/5 before converting to percentages.",
        ],
        strategy: "Convert each fraction cleanly to a percentage using its own denominator",
        guideRef: "Sexual Reproduction in Flowering Plants",
      },
      {
        id: "bio-reproduction-bm5-18",
        question:
          "Under ideal conditions, a single bacterium reproduces asexually by binary fission once every 20 minutes. Starting from 1 bacterium, how many genetically identical bacteria are present after 2 hours (120 minutes), assuming none die?",
        options: [
          "12 bacteria",
          "32 bacteria",
          "128 bacteria",
          "64 bacteria",
        ],
        answerIndex: 3,
        explanation:
          "In 120 minutes there are 120 ÷ 20 = 6 divisions, and each binary fission doubles the population: 1 → 2 → 4 → 8 → 16 → 32 → 64 (2⁶ = 64 bacteria). Common traps are multiplying linearly (6 × 2 = 12) or miscounting the doubling steps by one (getting 32 or 128).",
        difficulty: "challenge",
        hints: [
          "First find how many 20-minute intervals fit into 120 minutes.",
          "Remember that binary fission doubles the population every interval (2ⁿ), not adds 2.",
          "Double step by step starting from 1 six times.",
        ],
        strategy: "Count intervals n = 120/20 = 6, then compute 2⁶",
        guideRef: "Asexual vs Sexual Reproduction",
      },
      {
        id: "bio-reproduction-bm5-19",
        question:
          "Under a microscope, pollen grains from Plant P are large, sticky, and spiky in small numbers, whereas pollen grains from Plant Q are tiny, smooth, and light in huge numbers. Which conclusion is justified?",
        options: [
          "Plant P is wind-pollinated because spikes catch gusts, while Plant Q is insect-pollinated",
          "Plant P reproduces asexually via spores, while Plant Q reproduces sexually by runners",
          "Plant P is insect-pollinated so pollen clings to insects, while Plant Q is wind-pollinated",
          "Plant P uses water currents for pollen dispersal, while Plant Q relies on explosive pods",
        ],
        answerIndex: 2,
        explanation:
          "Insect-pollinated plants (Plant P) make large, sticky or spiky pollen in smaller quantities so grains cling to visiting insect bodies; wind-pollinated plants (Plant Q) release vast numbers of tiny, smooth, light pollen grains that travel easily on air currents. A classic misconception is thinking spikes act like sails to catch wind.",
        difficulty: "challenge",
        hints: [
          "Ask whether spiky, sticky surfaces help pollen stick to an insect or float freely in air.",
          "Recall which pollination method requires huge quantities of tiny light grains to overcome random loss.",
        ],
        strategy: "Match microscopic pollen morphology to pollination vector",
        guideRef: "Insect- vs Wind-Pollinated Flowers",
      },
      {
        id: "bio-reproduction-bm5-20",
        question:
          "Extension (beyond 4BI1): How does a diaphragm compare with a condom as a barrier method of contraception?",
        options: [
          "A diaphragm stops ovulation using hormones, whereas a condom kills sperm chemically",
          "Both physically block sperm from reaching the egg, but only the condom reduces STI spread",
          "Both cut and tie the reproductive ducts permanently, but only the diaphragm is reversible",
          "A diaphragm prevents body-fluid exchange against HIV, whereas a condom cannot block sperm",
        ],
        answerIndex: 1,
        explanation:
          "Both the condom and the diaphragm are physical barrier methods that stop sperm from reaching the egg, but the condom is the only common contraceptive method that also reduces the spread of STIs by blocking the exchange of body fluids. Treating all barrier methods as equally protective against STIs is a frequent exam error.",
        difficulty: "challenge",
        hints: [
          "Verify that both methods belong to the barrier group of contraception.",
          "Recall which specific barrier method also blocks the exchange of body fluids to reduce STI transmission.",
        ],
        strategy: "Compare shared barrier action vs unique STI protection of condoms",
        guideRef: "Sex Hormones and Sexually Transmitted Infections",
      },
    ],
  },
  {
    id: "bio-reproduction-bankmcq-6",
    title: "Question Bank — MCQ Paper 6",
    description:
      "Applied and synoptic reproduction: hormone feedback, contraception, HIV prevention, germination experiments, and structural adaptations.",
    questions: [
      {
        id: "bio-reproduction-bm6-01",
        question:
          "Which part of the female reproductive system receives the penis during sexual intercourse and later acts as the birth canal during delivery?",
        options: [
          "The oviduct",
          "The vagina",
          "The ovary",
          "The placenta",
        ],
        answerIndex: 1,
        explanation:
          "The vagina is the muscular passage that receives the penis during sexual intercourse and serves as the birth canal through which the baby passes during labour. Students sometimes confuse the vagina with the uterus (where the fetus develops) or the oviduct (where fertilisation occurs).",
        difficulty: "warmup",
        hints: [
          "Think of the lower passage opening to the outside of the female reproductive tract.",
          "Eliminate structures where eggs are made, fertilised, or nourished.",
        ],
        strategy: "Match dual function (intercourse + birth canal) to the vagina",
        guideRef: "Human Reproductive Systems",
      },
      {
        id: "bio-reproduction-bm6-02",
        question:
          "Extension (beyond 4BI1): During human labour, what structural change occurs at the cervix so the baby can leave the uterus?",
        options: [
          "The cervix thickens with extra blood vessels to hold the fetus inside",
          "The cervix fuses with the umbilical cord to form the afterbirth",
          "The cervix releases a surge of progesterone to halt uterine contractions",
          "The cervix dilates (widens) as uterine contractions push the baby downward",
        ],
        answerIndex: 3,
        explanation:
          "During labour, falling progesterone and rising oxytocin drive strong contractions of the muscular uterine wall while the cervix dilates (widens), allowing the baby to be pushed out through the cervix and vagina. Thinking the cervix thickens or secretes progesterone confuses labour with the maintenance phase of pregnancy.",
        difficulty: "warmup",
        hints: [
          "Remember that the cervix is normally a narrow muscular entrance at the base of the uterus.",
          "What must happen to that narrow opening before a baby's head can pass through?",
        ],
        strategy: "Recall the key mechanical steps of birth (contractions + cervix dilation)",
        guideRef: "The Menstrual Cycle, Pregnancy and the Placenta",
      },
      {
        id: "bio-reproduction-bm6-03",
        question:
          "Extension (beyond 4BI1): Which chemical method of contraception works by directly killing or immobilising sperm rather than altering menstrual hormones?",
        options: [
          "Spermicides",
          "The oral contraceptive pill",
          "A hormonal skin implant",
          "A contraceptive injection",
        ],
        answerIndex: 0,
        explanation:
          "Spermicides are chemical agents that directly kill or immobilise sperm before they can reach the egg, whereas the contraceptive pill, implant, and injection are hormonal methods that inhibit FSH and LH to stop ovulation. Grouping all chemical contraceptives together without distinguishing spermicides from hormone methods is a common trap.",
        difficulty: "core",
        hints: [
          "Notice the Latin root '-cide' meaning 'to kill'.",
          "Rule out the three methods that prevent ovulation via oestrogen and/or progesterone.",
        ],
        strategy: "Separate direct sperm-killing chemicals (spermicides) from ovulation-blocking hormones",
        guideRef: "Sex Hormones and Sexually Transmitted Infections",
      },
      {
        id: "bio-reproduction-bm6-04",
        question:
          "Extension (beyond 4BI1): Natural contraception such as the rhythm method (avoiding intercourse near ovulation) uses no artificial devices or hormones. What is its main drawback compared with hormonal or surgical methods?",
        options: [
          "It permanently stops the ovaries from producing oestrogen and progesterone",
          "It blocks the urethra and interferes with normal excretion of urine",
          "It is less reliable because ovulation timing can vary between menstrual cycles",
          "It destroys T-helper lymphocytes and lowers immunity against viral infections",
        ],
        answerIndex: 2,
        explanation:
          "The rhythm method avoids intercourse around the estimated fertile window near ovulation; although it requires no artificial aids, it is less reliable than hormonal or surgical methods because ovulation dates can shift unexpectedly between cycles. Students sometimes confuse the rhythm method with abstinence, which avoids intercourse altogether and so is completely reliable.",
        difficulty: "core",
        hints: [
          "Ask whether every woman ovulates on the exact same day every single month.",
          "Recall the key limitation stated for natural methods like the rhythm method.",
        ],
        strategy: "Evaluate reliability trade-offs of natural contraception",
        guideRef: "Sex Hormones and Sexually Transmitted Infections",
      },
      {
        id: "bio-reproduction-bm6-05",
        question:
          "Early in pregnancy, the corpus luteum secretes progesterone to maintain the uterine lining. Which organ also secretes progesterone during pregnancy to sustain the endometrium?",
        options: [
          "The pituitary gland",
          "The oviduct",
          "The amniotic sac",
          "The placenta",
        ],
        answerIndex: 3,
        explanation:
          "During pregnancy, progesterone is secreted by the corpus luteum and later by the placenta, keeping the uterine lining intact and inhibiting pituitary FSH and LH so no further ovulation occurs. A common trap is naming the pituitary gland, which secretes FSH and LH rather than progesterone.",
        difficulty: "core",
        hints: [
          "Check the source of progesterone specifically during pregnancy.",
          "Eliminate the pituitary gland (which makes FSH/LH) and the fluid-holding amniotic sac.",
        ],
        strategy: "Recall the placenta's endocrine role in secreting progesterone during pregnancy",
        guideRef: "Sex Hormones and Sexually Transmitted Infections",
      },
      {
        id: "bio-reproduction-bm6-06",
        question:
          "Which combination consists exclusively of male secondary sexual characteristics triggered by testosterone at puberty?",
        options: [
          "Widening of the hips, breast development, and onset of menstruation",
          "Deepening of the voice, facial hair growth, and increased muscle development",
          "Deepening of the voice, thickening of the endometrium, and ovulation",
          "Growth of the ovaries, release of pituitary FSH, and facial hair growth",
        ],
        answerIndex: 1,
        explanation:
          "Testosterone from the testes stimulates male secondary sexual characteristics: a deeper voice, facial, body and pubic hair, and more muscle. It also makes the testes and penis grow and starts sperm production. Any option listing hip widening, menstruation, ovaries, or endometrium mixes in female oestrogen-controlled traits.",
        difficulty: "core",
        hints: [
          "Scan each choice carefully to spot any female reproductive structures or processes.",
          "Select the choice where every single trait is driven by testosterone.",
        ],
        strategy: "Filter out options containing female oestrogen-driven traits",
        guideRef: "The Menstrual Cycle, Pregnancy and the Placenta",
      },
      {
        id: "bio-reproduction-bm6-07",
        question:
          "Extension (beyond 4BI1): Which public-health precaution specifically prevents the spread of HIV through medical blood transfusions?",
        options: [
          "Screening all donated blood and blood products before transfusion",
          "Boiling donated blood samples to denature any retrovirus particles",
          "Replacing human blood plasma with amniotic fluid during surgery",
          "Treating every blood donor with oral contraceptive pills beforehand",
        ],
        answerIndex: 0,
        explanation:
          "Because HIV can be transmitted through transfusion of infected blood, health services screen blood and blood products for HIV before they are transfused into patients. Boiling blood would destroy its own cells and proteins, making it unusable for transfusion.",
        difficulty: "core",
        hints: [
          "Recall the four main prevention measures listed against HIV transmission.",
          "Think of how hospitals verify that donated blood is safe without damaging the blood cells.",
        ],
        strategy: "Match HIV transmission route (infected blood) to its prevention (screening)",
        guideRef: "Sex Hormones and Sexually Transmitted Infections",
      },
      {
        id: "bio-reproduction-bm6-08",
        question:
          "Extension (beyond 4BI1): An HIV-positive woman receives antiretroviral therapy (ART) throughout pregnancy. What is the main purpose of giving ART during pregnancy?",
        options: [
          "To trigger ovulation early so the baby is born before 40 weeks of gestation",
          "To stimulate maternal antibodies that cure HIV permanently inside the placenta",
          "To suppress viral levels and prevent mother-to-child transmission of HIV",
          "To dissolve the amniotic sac so maternal and fetal blood can mix safely",
        ],
        answerIndex: 2,
        explanation:
          "HIV can pass from an infected mother to her child during pregnancy, birth or breastfeeding; giving antiretroviral therapy (ART) during pregnancy suppresses HIV to undetectable levels, effectively preventing mother-to-child transmission. A common trap is thinking ART cures the mother permanently rather than suppressing viral replication.",
        difficulty: "core",
        hints: [
          "Remember that mother-to-child transfer during pregnancy, birth or breastfeeding is one route of HIV transmission.",
          "Recall how ART prevents transmission without curing the virus.",
        ],
        strategy: "Connect ART in pregnancy to preventing mother-to-child HIV transmission",
        guideRef: "Sex Hormones and Sexually Transmitted Infections",
      },
      {
        id: "bio-reproduction-bm6-09",
        question:
          "Extension (beyond 4BI1): Why do health programmes advise people never to share needles or syringes when injecting medicines or drugs?",
        options: [
          "Shared needles block T-helper lymphocytes from leaving the bone marrow",
          "Traces of infected blood inside a shared needle can transmit HIV directly",
          "Used syringes carry airborne pollen and fungal spores that cause AIDS",
          "Needle sharing causes bacterial gonorrhoea to mutate into a retrovirus",
        ],
        answerIndex: 1,
        explanation:
          "Sharing contaminated needles or syringes transfers infected blood directly into another person's bloodstream, making it a major transmission route for HIV; never sharing needles is therefore a key prevention strategy. Claiming that bacteria mutate into HIV confuses two unrelated pathogen groups.",
        difficulty: "core",
        hints: [
          "Identify which infected body fluid remains inside a previously used syringe.",
          "Link that fluid directly to the known modes of HIV transmission.",
        ],
        strategy: "Link contaminated needles → blood-to-blood HIV transmission",
        guideRef: "Sex Hormones and Sexually Transmitted Infections",
      },
      {
        id: "bio-reproduction-bm6-10",
        question:
          "In addition to cushioning the fetus against mechanical knocks, which two functions are performed by the amniotic fluid inside the amniotic sac?",
        options: [
          "Maintaining a stable temperature and allowing the fetus to move and develop freely",
          "Delivering oxygen to fetal tissues and removing carbon dioxide and urea waste",
          "Secreting oestrogen and progesterone to prevent further monthly ovulation",
          "Digesting stored starch reserves and activating enzymes during early implantation",
        ],
        answerIndex: 0,
        explanation:
          "Inside the amniotic sac (amnion), amniotic fluid cushions the fetus against physical shock, maintains a constant stable temperature, and provides buoyant space so the fetus can move and develop freely. Students frequently misattribute gas and waste exchange to amniotic fluid instead of the placenta.",
        difficulty: "core",
        hints: [
          "Eliminate functions belonging to the placenta or the ovaries.",
          "Think about the thermal and physical benefits of being suspended in warm liquid.",
        ],
        strategy: "Recall all three roles of amniotic fluid (cushioning, temperature, movement)",
        guideRef: "The Menstrual Cycle, Pregnancy and the Placenta",
      },
      {
        id: "bio-reproduction-bm6-11",
        question:
          "Extension (beyond 4BI1): Why are pregnant women strongly advised to avoid alcohol and tobacco smoke throughout gestation?",
        options: [
          "Alcohol and smoke immediately trigger menopause and dissolve the corpus luteum",
          "They thicken the amniotic fluid so the umbilical cord can no longer bend",
          "They block maternal antibodies from forming inside the woman's bone marrow",
          "Harmful chemicals from smoke and alcohol cross the placenta and harm fetal development",
        ],
        answerIndex: 3,
        explanation:
          "Although maternal and fetal blood do not mix, small harmful molecules from alcohol and tobacco smoke can diffuse across the placental membranes into the fetal circulation and damage fetal growth and development. A common misconception is believing the placenta blocks all harmful toxins completely.",
        difficulty: "core",
        hints: [
          "Remember that the placental membrane allows small dissolved molecules to cross by diffusion.",
          "Ask whether alcohol and smoke chemicals stay trapped in the mother or reach the fetus.",
        ],
        strategy: "Connect placental permeability to antenatal avoidance of alcohol and smoke",
        guideRef: "The Menstrual Cycle, Pregnancy and the Placenta",
      },
      {
        id: "bio-reproduction-bm6-12",
        question:
          "Which statement correctly compares the negative feedback effects of oestrogen and progesterone on the pituitary gland during the menstrual cycle?",
        options: [
          "Oestrogen inhibits LH only, whereas progesterone stimulates both FSH and LH",
          "Both oestrogen and progesterone continuously stimulate FSH throughout all 28 days",
          "Oestrogen inhibits FSH secretion, whereas progesterone inhibits both FSH and LH",
          "Progesterone inhibits oestrogen synthesis directly, whereas oestrogen blocks oxytocin",
        ],
        answerIndex: 2,
        explanation:
          "Oestrogen inhibits pituitary FSH secretion (while at peak levels around day 13 it triggers a positive-feedback LH surge), whereas progesterone inhibits both FSH and LH so no new follicles mature and no further ovulation occurs during the luteal phase or pregnancy. Confusing which hormone inhibits both FSH and LH is a high-frequency exam trap.",
        difficulty: "challenge",
        hints: [
          "Recall which hormone inhibits FSH alone (and triggers LH at high levels).",
          "Recall which hormone shuts down BOTH pituitary hormones after ovulation and during pregnancy.",
        ],
        strategy: "Map feedback arrows: oestrogen ⊣ FSH (and +→ LH at peak); progesterone ⊣ FSH & LH",
        guideRef: "The Menstrual Cycle, Pregnancy and the Placenta",
      },
      {
        id: "bio-reproduction-bm6-13",
        question:
          "Besides triggering ovulation around day 14, what second role does luteinising hormone (LH) perform in the ovary?",
        options: [
          "It stimulates the empty follicle to form the corpus luteum and secrete progesterone",
          "It directly repairs and thickens the endometrium immediately after menstruation",
          "It stimulates diploid egg cells in the ovary to divide rapidly by mitosis",
          "It causes the placenta to detach from the uterine wall at the end of gestation",
        ],
        answerIndex: 0,
        explanation:
          "In addition to its surge triggering ovulation, LH stimulates the ruptured follicle to develop into the corpus luteum, which then secretes progesterone to maintain the uterine lining. Students often remember only LH's ovulation role and forget why the hormone is literally named 'luteinising' (corpus luteum-forming) hormone.",
        difficulty: "challenge",
        hints: [
          "Look closely at the word 'luteinising' in luteinising hormone — it relates to 'corpus luteum'.",
          "Ask what happens to the follicle right after it releases the egg on day 14.",
        ],
        strategy: "Use the name 'luteinising hormone' to recall corpus luteum formation",
        guideRef: "The Menstrual Cycle, Pregnancy and the Placenta",
      },
      {
        id: "bio-reproduction-bm6-14",
        question:
          "Extension (beyond 4BI1): A woman chooses surgical sterilisation in which both of her oviducts are cut and tied. What is the biological effect of this operation?",
        options: [
          "Her ovaries stop secreting oestrogen and progesterone, ending puberty traits immediately",
          "Her menstrual cycle halts permanently because FSH can no longer leave the pituitary",
          "Her uterus shrinks and can no longer receive blood through the uterine wall",
          "Sperm cannot reach eggs released from her ovaries, so fertilisation cannot occur",
        ],
        answerIndex: 3,
        explanation:
          "Cutting and tying the oviducts prevents sperm swimming up from the uterus from meeting an egg released by an ovary, so fertilisation cannot happen; because the ovaries remain intact and release hormones into the bloodstream, her menstrual cycle and hormone levels continue normally. A frequent misconception is thinking tying the oviducts stops ovarian hormones or menstruation.",
        difficulty: "challenge",
        hints: [
          "Remember that hormones travel in the blood, whereas gametes travel through the oviducts.",
          "Ask whether cutting the oviducts blocks blood hormones or blocks gametes from meeting.",
        ],
        strategy: "Separate blood-borne hormones from duct-transported gametes",
        guideRef: "Sex Hormones and Sexually Transmitted Infections",
      },
      {
        id: "bio-reproduction-bm6-15",
        question:
          "Why can insect-pollinated flowers such as clover succeed while producing far fewer pollen grains than wind-pollinated flowers such as grass?",
        options: [
          "Clover pollen grains divide repeatedly by mitosis after landing on the petals",
          "Insects deliver sticky pollen directly from flower to flower, wasting far less pollen",
          "Clover flowers have feathery external stigmas that sweep the air completely clean",
          "Insect-pollinated flowers do not require gamete fusion inside the ovule to form seeds",
        ],
        answerIndex: 1,
        explanation:
          "By attracting insects with bright petals, scent, and nectar, insect-pollinated flowers achieve targeted transfer of sticky pollen from one flower directly to another of the same species, whereas wind dispersal is random and wastes vast amounts of airborne pollen. Students sometimes wrongly assume insect pollen divides after leaving the anther.",
        difficulty: "challenge",
        hints: [
          "Compare the precision of a bee visiting flower after flower versus blowing pollen randomly into the wind.",
          "Think about energy trade-offs: petals and nectar versus millions of wasted pollen grains.",
        ],
        strategy: "Explain pollen-quantity trade-off via targeted vs random dispersal",
        guideRef: "Insect- vs Wind-Pollinated Flowers",
      },
      {
        id: "bio-reproduction-bm6-16",
        question:
          "Two batches of moist bean seeds with plenty of oxygen are kept for 24 hours at different temperatures: Batch X at 2 °C and Batch Y at 65 °C. Both batches are then moved to 20 °C for a week. Batch X germinates normally, whereas Batch Y fails to germinate. What best explains this result?",
        options: [
          "At 2 °C the seed coat split early, whereas 65 °C sealed the coat against water entry",
          "At 2 °C respiration stopped permanently, whereas 65 °C paused enzyme action briefly",
          "At 2 °C enzymes were only slowed reversibly, whereas 65 °C denatured the embryo's enzymes",
          "At 2 °C stored starch increased rapidly, whereas 65 °C blocked sunlight from the shoot",
        ],
        answerIndex: 2,
        explanation:
          "At low temperature (2 °C), low kinetic energy only slows germination enzymes reversibly, so warming to 20 °C restores activity and germination proceeds; at 65 °C, extreme heat irreversibly denatures the embryo's enzymes (and kills the embryo), so returning to 20 °C cannot rescue germination. A common trap is confusing reversible cold slowing with irreversible heat denaturation.",
        difficulty: "challenge",
        hints: [
          "Apply what you know about how cold temperatures versus very high temperatures affect enzyme shape.",
          "Notice why Batch X recovered once moved to 20 °C, whereas Batch Y did not.",
        ],
        strategy: "Contrast reversible low-temperature slowing with irreversible heat denaturation",
        guideRef: "Sexual Reproduction in Flowering Plants",
      },
      {
        id: "bio-reproduction-bm6-17",
        question:
          "A plant species relies almost entirely on self-pollination rather than cross-pollination. Why do its offspring show less genetic variation than cross-pollinated plants, even though self-pollination is still sexual reproduction?",
        options: [
          "Self-pollination skips meiosis and produces diploid pollen grains by mitosis only",
          "Self-pollination occurs without gamete fusion, forming clones directly from petals",
          "Self-pollinated ovules turn directly into fruits without forming an embryo inside",
          "Both male and female gametes come from the same parent plant, limiting the allele pool",
        ],
        answerIndex: 3,
        explanation:
          "Self-pollination is still sexual reproduction (meiosis and fertilisation still occur), so some variation arises, but because both pollen and ovule come from the same parent plant, no new alleles are introduced from another individual — producing less genetic variation than cross-pollination. A classic misconception is equating self-pollination with asexual cloning.",
        difficulty: "challenge",
        hints: [
          "Remember that self-pollination still involves gametes and fertilisation, so it is NOT asexual.",
          "Compare the variety of alleles available from one parent plant versus two different parent plants.",
        ],
        strategy: "Distinguish self-pollination (less variation, 1 plant) from asexual cloning (no variation)",
        guideRef: "Sexual Reproduction in Flowering Plants",
      },
      {
        id: "bio-reproduction-bm6-18",
        question:
          "After human eggs are fertilised by sperm in an IVF laboratory and divide into early embryos, one or more embryos are placed into the woman's uterus. Into which specific layer must an embryo embed for pregnancy to continue?",
        options: [
          "The endometrium (thickened lining of the uterus)",
          "The ciliated lining of the oviduct",
          "The corpus luteum inside the ovary",
          "The jelly coat surrounding the unfertilised egg",
        ],
        answerIndex: 0,
        explanation:
          "Whether fertilisation occurs naturally in the oviduct or in a laboratory during IVF, the developing embryo must implant into the endometrium — the blood-rich lining of the uterus maintained by progesterone — to establish pregnancy and form a placenta. Confusing the uterine lining (endometrium) with the oviduct lining or corpus luteum is a common slip.",
        difficulty: "challenge",
        hints: [
          "Recall the biological name for the lining of the uterus where implantation happens.",
          "Eliminate structures inside the ovary or oviduct.",
        ],
        strategy: "Connect IVF embryo transfer directly to endometrium implantation",
        guideRef: "Human Reproductive Systems",
      },
      {
        id: "bio-reproduction-bm6-19",
        question:
          "In late-stage AIDS, opportunistic infections such as pneumonia and tuberculosis often become life-threatening. What directly explains why these infections are so dangerous at this stage?",
        options: [
          "HIV turns into pneumonia bacteria once antiretroviral therapy is started",
          "Progressive destruction of T-helper lymphocytes leaves immunity too weak to fight pathogens",
          "HIV blocks red blood cells from carrying oxygen across the lungs into the blood",
          "High progesterone levels inhibit the bone marrow from releasing any blood plasma",
        ],
        answerIndex: 1,
        explanation:
          "HIV infects and progressively destroys T-helper lymphocytes (white blood cells); in the late stage known as AIDS, immunity is so severely compromised that opportunistic infections such as pneumonia and tuberculosis — and certain cancers — become life-threatening. HIV does not transform into bacteria or directly destroy red blood cells.",
        difficulty: "challenge",
        hints: [
          "Recall which immune cells HIV infects and progressively destroys.",
          "Link the loss of those cells to why normally manageable infections become fatal in AIDS.",
        ],
        strategy: "Trace HIV → loss of T-helper lymphocytes → AIDS → fatal opportunistic infections",
        guideRef: "Sex Hormones and Sexually Transmitted Infections",
      },
      {
        id: "bio-reproduction-bm6-20",
        question:
          "A fruit grower propagates a prized sweet strawberry plant using runners for commercial tunnels, while also cross-pollinating two different strawberry varieties in a trial plot. Why does combining both methods make biological sense?",
        options: [
          "Runners generate maximum genetic variation, whereas cross-pollination ensures identical fruit size",
          "Runners require two mates for faster growth, whereas cross-pollination needs only one parent",
          "Runners rapidly clone the prized genotype, whereas cross-pollination creates variation for new traits",
          "Runners prevent fertilisation in insects, whereas cross-pollination removes all alleles by meiosis",
        ],
        answerIndex: 2,
        explanation:
          "Asexual propagation via runners rapidly produces genetically identical clones that preserve the exact prized flavour in a controlled greenhouse, whereas sexual cross-pollination combines alleles from two varieties to generate genetic variation for breeding improved traits such as disease resistance. Swapping which method preserves uniformity versus generates variation is the central conceptual trap here.",
        difficulty: "challenge",
        hints: [
          "Match runners (asexual) to uniform cloning of an already desirable genotype.",
          "Match cross-pollination (sexual) to mixing alleles from two varieties to obtain new combinations.",
        ],
        strategy: "Apply asexual vs sexual trade-offs to a real plant-breeding scenario",
        guideRef: "Asexual vs Sexual Reproduction",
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
