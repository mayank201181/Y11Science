# Storyboard — Lab Notes Live · Ep 4: The Dead Enzyme Crime (`bio-enzymes`)

**Format:** 8-scene mockumentary comedy in **Lab S1** (IGCSE Triple Science Bench, Edexcel 4BI1 · 2.10–2.14B, Singapore).
**Cast:** Rohan (`rohan`, `am_puck` — confronting his signature "enzymes die at 60 °C" crime!), Dr Patel (`dr_patel`, `bf_emma`), Cell (`cell`, `af_bella` — lead biology star), Mole (`mole`, `bm_george`), Joule (`joule`, `af_sky`), Narrator (`narr`, `af_heart`).
**Kit:** `["sitcom", "sci11"]` (`lib.js`, `kit.js`, `sitcom.js`, `sci11.js`).
**Stage:** 1200 × 750 SVG; keep top-left (`x < 560, y < 100`) clear for the chapter badge on scenes 1–7.

---

## 00 `cold`: The Dead Enzyme Crime (`card: False`)
**Layout & art:** `sci11Room` (Lab S1 bench & board — note the lab poster already screams `DENATURED · NEVER 'KILLED'`!), character confessionals (`sci11Conf`), custom red-pen exam stamp (`sci11Stamp`), animated **Active Site Crime-Scene Tape & Lock** panel for Cell, ending on `sci11Title` ("Episode 4: The Dead Enzyme Crime") with full 5-character cast lineup.
- `open`: Wide Lab S1 zoom; location pill `Lab S1 · Singapore · Edexcel 4BI1 · Enzymes`.
- `rohan1`: Rohan smugs on left holding his lab conclusion card showing 3 red-pen blunders ("At 60 °C amylase was killed dead", "Freezing at −10 °C ruined it forever", "Starch has the exact same shape as the active site").
- `patel1`: Dr Patel deadpan on left, Rohan shocked on right; camera shakes as `0 / 3  NO PULSE!` stamp slams across his card.
- `cell1`: Cell confessional with bespoke animated **Active Site Crime-Scene Panel** — crossing out "KILLED" and "SAME SHAPE", locking in **DENATURED** (active site changes shape) and **COMPLEMENTARY SHAPE**.
- `mole1`: Mole confessional; card explains **Cold NEVER denatures** (reversible slowing only) and enzymes are **biological catalysts** reused over and over without being used up.
- `joule1`: Joule confessional; warning card shows **Kinetic energy → more frequent successful collisions** plus **Rate ∝ 1 ÷ time** (never flip time and rate!).
- `title`: **Showpiece** — `sci11Title` ("LAB NOTES LIVE — Episode 4: The Dead Enzyme Crime") pops over full 5-character cast lineup.

## 01 `lockkey`: Catalysts & the lock-and-key model (`short: "Lock & key"`)
**Layout & art:** `sci11StageBg` dark spotlight + `sci11Room` + confessionals. **Showpiece bespoke SVG:** **Animated Lock-and-Key Active Site Cycle** — custom enzyme with carved geometric active-site notch, complementary substrate gliding in to form the glowing **Enzyme–Substrate Complex**, splitting into two **Products** while releasing the **unchanged Enzyme** ready to repeat, plus a mismatched Protein bouncing off Amylase! Also includes a bespoke **Activation Energy Barrier Lowering** curve.
- `cat`: Dr Patel defines **catalyst** and **enzyme** (protein molecule acting as a **biological catalyst**, speeds up reactions without being used up → reused thousands of times per second).
- `act`: **Activation Energy Graph** — two animated curves (Uncatalysed high mountain vs Enzyme-catalysed low pass) proving enzymes **lower activation energy** by orienting/straining bonds without supplying energy.
- `meta`: Metabolic roles & `-ase` naming rule card: Digestion (amylase → starch, protease → protein, lipase → lipids), respiration, photosynthesis, DNA replication.
- `liver`: Animated **Liver Catalase Beaker** (`beaker` + rising O₂ `bubbles`) demonstrating `2H₂O₂ → 2H₂O + O₂` fizzing again when extra H₂O₂ is added because catalase is regenerated unchanged!
- `site`: Zoomed Enzyme cross-section labelling the **active site** (precise 3D shape formed by amino acid side chains) and the **substrate** (molecule acted upon).
- `lock`: **Showpiece** — Full **Animated Lock-and-Key Cycle**: Substrate (key) docks into complementary Active Site (lock) → **Enzyme–Substrate Complex** → Products released + **Free Enzyme unchanged**! Stamp crosses out "SAME SHAPE" → locks in **COMPLEMENTARY**.
- `spec`: **Specificity Test** — Amylase cleaves complementary Starch while mismatched Protein bounces off; red warning crosses out "chooses" / "recognises".
- `induce`: `sci11Compare` contrasting **Lock-and-Key (Fischer, 1894 — rigid fit, IGCSE standard)** vs **Induced-Fit (Koshland, 1958 — active site flexes slightly to mould around substrate; still complementary & specific)**.

## 02 `temperature`: Temperature, kinetic energy & denaturation (`short: "Temperature curve"`)
**Layout & art:** `sci11StageBg` + `sci11Room` + confessionals. **Showpiece bespoke SVG:** **Asymmetric Rate vs Temperature Curve (10 °C → 60 °C)** paired with a live `thermometer` and animated **Active-Site Morph Box** that stays crisp at 10–40 °C while particles speed up, then breaks glowing H-bonds and warps irreversibly above 45–60 °C!
- `phases`: Dr Patel introduces the **3-phase temperature curve** (rising, peak optimum, steep falling cliff) and exam rule: quote graph values for every phase.
- `rise`: **Showpiece (Phase 1)** — Temperature climbs 10 °C → 37 °C on the curve; animated `particleBox`-style colliding molecules speed up as **kinetic energy** rises → **more frequent successful collisions** → more E–S complexes per second.
- `opt`: **Showpiece (Phase 2)** — Peak indicator pulses at **Optimum temperature** (~37 °C human body enzymes, ~40 °C typical lab curve) with side callout: **Thermophilic bacteria > 70 °C** (active at 80 °C — NOT all enzymes peak at 37 °C!).
- `denat`: **Showpiece (Phase 3)** — Curve plunges 45 °C → 60 °C; glowing **hydrogen & ionic bonds** snap, the **active site warps**, and substrate bounces away — **DENATURED**! Red stamp slams over "KILLED".
- `cool`: `sci11Compare` contrasting **Reversible Cold Inactivation** (4 °C fridge / −10 °C freezer / −80 °C storage — active site intact, warming restores rate) vs **Irreversible Heat Denaturation** (60–80 °C → cool to 37–40 °C → permanently zero activity!).
- `q10`: Dr Patel defines **Q₁₀** (`rate at T+10 °C ÷ rate at T ≈ 2` below optimum).
- `q10calc`: `sci11Steps` exact worked calculation: Rate = `6` units at `20 °C`, `Q₁₀ = 2` → `30 °C`: `6 × 2 = 12` units → `40 °C` (two 10 °C steps): `12 × 2 = 24` units!

## 03 `phsat`: pH curves & substrate saturation (`short: "pH & saturation"`)
**Layout & art:** `sci11StageBg` + `sci11Room` + confessionals. **Showpiece bespoke SVG:** **Triple pH Bell Curve Plot** (Pepsin pH 2, Amylase pH 7, Trypsin pH 8) with live H⁺ / OH⁻ bond-disruption diagram, followed by an animated **Substrate Concentration Rise-then-Plateau Curve** paired with **4 Active-Site Supermarket Tills** filling to 100% **SATURATED**!
- `phintro`: Every enzyme has an **optimum pH**; deviating in either direction reduces activity → symmetric bell curve.
- `phmech`: Bespoke **Charged Side-Chain Diagram** showing excess **H⁺** (acid) or **OH⁻** (alkali) altering amino acid charges, disrupting ionic/hydrogen bonds, warping active-site shape → extreme pH (e.g. pH 1 or pH 12) **denatures irreversibly**! Crosses out "enzyme doesn't like the pH".
- `phtrio`: **Showpiece (pH)** — Three animated bell curves draw across pH 1–13: **Pepsin** (stomach protease, **pH 2**), **Salivary Amylase & Catalase** (**pH 7**), **Trypsin** (small intestine protease, **pH 8** — neutralised by alkaline bile & pancreatic juice).
- `peptrap`: Rohan tests pepsin in the small intestine (pH 7–8) → sharp drop in activity because pH 7–8 is 5–6 units away from pepsin's pH 2 optimum!
- `subintro`: **Showpiece (Substrate)** — Animated **Rate vs Substrate Concentration** curve rises steeply then flattens into a **horizontal plateau** — NEVER falls (substrate NEVER denatures enzymes!).
- `tills`: Animated **Supermarket-Tills Active-Site Saturation Panel**: Phase 1 (2/4 tills busy — adding substrate raises complexes per second, roughly directly proportional); Phase 2 (4/4 tills full + queue — **SATURATED**, **enzyme concentration** is now limiting!).
- `enzconc`: Contrast card: increase **enzyme concentration** (more active sites) with excess substrate → rate keeps rising!
- `three`: **3-Graph Side-by-Side Cheat Sheet** comparing Temperature bell, pH bell, and Substrate rise-then-plateau.

## 04 `practical`: Practicals: iodine tile & catalase rate (`short: "Enzyme practicals"`)
**Layout & art:** `sci11StageBg` + `sci11Room` + confessionals. **Showpiece bespoke SVG:** **Animated Spotting-Tile Iodine Practical Rig** (37 °C water bath + buffer + starch/amylase tube + animated pipette dropping samples at 0 s, 30 s, 60 s, 90 s, 120 s, 150 s as wells shift from **blue-black** to **stays orange-brown**!) AND **Catalase Gas-Syringe Rig** (`2H₂O₂ → 2H₂O + O₂` pushing a graduated syringe plunger).
- `iodine`: **Iodine Test Panel**: Orange-brown iodine traps inside helical amylose (starch) coils → **blue-black**; once amylase digests all starch to **maltose**, iodine **stays orange-brown** (detects starch, NOT amylase!).
- `tile`: **Showpiece (Practical 1)** — Animated **Water Bath + Spotting Tile Rig**: buffer controls pH (or tests pH 4, 6, 7, 8, 10 at fixed 37 °C water bath); sample every **30 s** until iodine stays orange-brown.
- `vars`: `sci11Steps` Fair-Test Variables & Reliability board: **IV** (1 changed: temp or pH), **DV** (time for starch to disappear), **CVs** (volumes & concentrations of starch/amylase, buffer pH / water-bath temp), **Repeat ≥ 3× & mean** to reduce random errors.
- `rate1`: `sci11Steps` Worked Calculation 1 (`rate ∝ 1 ÷ time`): Starch gone in **50 s** at 30 °C (`1 ÷ 50 = 0.02 s⁻¹`) vs **25 s** at 40 °C (`1 ÷ 25 = 0.04 s⁻¹`) → `50 ÷ 25 = 2` (**twice as fast!**).
- `yaxis`: Warning `sci11Compare`: **"Rate" y-axis** (bell peaks at optimum) vs **"Time taken" y-axis** (U-shape bottoms out at optimum — read axes carefully!).
- `catrig`: **Showpiece (Practical 2)** — Animated **Catalase + H₂O₂ Gas-Syringe Rig**: potato/liver discs in water bath catalyse `2H₂O₂ → 2H₂O + O₂`, pushing syringe plunger to measure O₂ volume per unit time.
- `rate2`: `sci11Steps` Worked Calculation 2 (`rate = volume ÷ time`): **36 cm³** of O₂ collected in **30 s** → `36 ÷ 30 = 1.2 cm³/s`!
- `runout`: Mini **O₂ Volume vs Time Graph** showing steep initial rise then plateau because **substrate (H₂O₂) is used up** — NOT denaturation!

## 05 `uses`: Enzymes at home & in industry (`short: "Uses of enzymes"`)
**Layout & art:** `sci11StageBg` + `sci11Room` + confessionals. **Showpiece bespoke SVG:** **Animated Biological Washing Machine (35 °C vs 90 °C)** showing proteases & lipases digesting insoluble blood/grease stains into soluble rinse-away fragments at 35 °C while 90 °C denatures them, plus an **Industrial Enzyme Gallery** and **Immobilised Alginate-Bead Lactase Column**!
- `why`: Why industry uses enzymes: fast, specific, reused in tiny amounts, work in **mild conditions** (low temp, no harsh acids/alkalis).
- `wash`: **Showpiece (Washing Powders)** — Animated dual-drum **35 °C Cool Wash vs 90 °C Boil Wash**: **proteases** break insoluble blood/egg/grass proteins into soluble amino acids; **lipases** break grease into soluble fatty acids & glycerol.
- `washpros`: `sci11Compare` **Advantages** (work at lower 30–40 °C → save electricity/money, protect delicate fabrics) vs **Limitations** (denatured by very hot 90 °C washes, can cause allergies/skin irritation, less effective in very hard water).
- `food1`: **Food & Drink Gallery 1**: **Pectinase** (breaks pectin in fruit cell walls → greater **juice yield & clarity**) and **Lactase** (breaks lactose → **glucose + galactose** for **lactose-free milk**).
- `food2`: **Food & Drink Gallery 2**: **Carbohydrases / amylases** (starch → **sugar syrup**), **Isomerase** (glucose → much sweeter **fructose** for diet/slimming foods), and **Proteases** (pre-digest protein in **baby foods**).
- `immob`: **Showpiece (Biotechnology)** — Animated **Immobilised Lactase Alginate-Bead Column**: milk flows past trapped lactase beads → enzyme is reused continuously and product exits **enzyme-free**!

## 06 `recap`: Save yourself some marks (`short: "★"`)
**Layout & art:** `sci11Room` for hooks, then rapid 6-character confessionals (`sci11Conf`) with red-tab `TRAP 1`–`TRAP 6` cards.
- `intro`: Banner card: **SAVE YOURSELF SOME MARKS — 4 Memory Hooks + 6 IGCSE Examiner Traps**.
- `hooks`: Four stacked tick cards stagger in: **Lock & Key**, **3-Phase Temp Curve**, **Buffers & Water Bath**, **3 Graph Shapes**.
- `t1`–`t6`: Six rapid confessional trap cards (`✗` misconception vs `✓` mark-scheme phrasing) from `bio-enzymes.ts` & `memoryPitfalls.ts`.

## 07 `quiz`: Quick-fire quiz (`short: "?"`)
**Layout & art:** Built with `sci11QuizScene(S, { accent: SCI11.accent, extra })` — rotating sunburst rays, cast spotlight on left, question card + 4.0s countdown ring + ticked answer card on right, outro card hidden cleanly before the 2-line sitcom callback stinger (`sting1`, `sting2`) showing Dr Patel's **"CASE CLOSED — ZERO DEAD ENZYMES"** badge!
- `intro`: Quiz title + Rohan welcomes 5 rapid-fire IGCSE Enzymes questions.
- `q1`/`a1` through `q5`/`a5`: 5 questions with `pause: 4.0` covering amylase specificity (complementary shape + E–S complex), 80 °C → 37 °C irreversible denaturation, pepsin (pH 2) & trypsin (pH 8) optima, `50 s vs 25 s` spotting-tile rate ratio (`2× faster`), and high-substrate plateau saturation (enzyme concentration limiting).
- `outro`: Dr Patel points to **Practise** (hidden at `at('sting1') - 0.05`).
- `sting1` & `sting2`: Custom **CASE CLOSED — ZERO DEAD ENZYMES** stinger card; Rohan catches himself before saying "killed" and saves himself with "**irreversibly denatured!**".
