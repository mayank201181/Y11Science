# Storyboard — Lab Notes Live, Episode 16: *Protons Never Move* (`chem-atoms`)

**Topic:** Year 11 IGCSE Science · Edexcel 4CH1 Chemistry · 1.14–1.17 — Atomic Structure (`lib/topics/chem-atoms.ts` & `lib/memoryPitfalls.ts`)  
**Cast:** Rohan (`rohan`), Dr Patel (`dr_patel`), Mole (`mole`, star of Chemistry), Joule (`joule`), Cell (`cell`), Narrator (`narr`).  
**Kit:** `["sitcom", "sci11"]`. All 8 scenes run on the 1200 × 750 stage with `x < 560, y < 100` kept clear for the chapter tag.

---

## 00 `cold`: Protons Never Move (no chapter card)
**Layout & art:** Lab S1 room (`sci11Room`), confessionals (`sci11Conf`), custom animated **Nucleus Vault Door** with red `PROTONS NEVER MOVE!` stamp, and Episode 16 title card (`sci11Title`).
- `open`: Room establishes Lab S1, Singapore (`Edexcel 4CH1 · Atomic Structure` pill).
- `rohan1`: Rohan smug at desk holding error-packed flashcard (`ROHAN'S FLASHCARD`: wrong isotope definition, "half a neutron" for Cl 35.5, Potassium `2,8,9`, "add 2 protons for Mg²⁺").
- `patel1`: Dr Patel deadpan; Rohan shocked; camera shake + giant red `0 / 4  RED-PEN ALERT` stamp.
- `mole1`: **Showpiece preview** — Mole confessional with animated heavy steel **Nucleus Vault** locking `6p⁺` inside while slamming `PROTONS NEVER MOVE!` (`6p = Carbon → 7p = Nitrogen!`).
- `mole2`: Mole confessional comparing `³⁵Cl (75%)` and `³⁷Cl (25%)` balancing cleanly at `Ar = 35.5` — no half-neutrons!
- `joule1`: Joule confessional showing the `2, 8, 8` shell capacity cap (`2,8,9` crossed out → `2,8,8,1`).
- `cell1`: Cell confessional noting `¹⁴C` and `¹²C` share identical chemistry inside living organisms (`2,4` electrons).
- `title`: Full cast lineup under `LAB NOTES LIVE — Episode 16: Protons Never Move`.

---

## 01 `particles`: Inside the atom & nuclear symbols
**Layout & art:** Lab S1 + dark spotlight stage (`sci11StageBg`); custom animated **Oxygen-16 Atom Blueprint** (pulsing nucleus with `8p⁺` and `8n⁰`, orbiting `2,6` electrons) + **Sub-atomic Particle Table** + **A / Z / (A−Z) Formula Triangle** + **Nuclear Symbol Decoder**.
- `atom`: Dr Patel introduces the tiny, dense **nucleus** surrounded by orbiting **electron shells (energy levels)** over the animated Oxygen-16 Bohr model (`8p⁺, 8n⁰, 2,6 e⁻`).
- `pn`: Mole highlights the nucleus (`Protons: charge +1, mass 1`; `Neutrons: charge 0, mass 1`) in a clean animated particle properties table.
- `elec`: Joule highlights orbiting electrons (`charge −1, relative mass 1/1836 ≈ 0, negligible`), stamping a warning separating charge (`−1`) from negligible mass (`≈ 0`).
- `neut`: Rohan confessional: neutral atom charge balance meter showing `+1` protons and `−1` electrons cancelling to net `0`.
- `az`: Dr Patel explains **proton number (atomic number, Z)** uniquely identifying the element, and **nucleon number (mass number, A)** = protons + neutrons (electrons excluded because `1/1836` is negligible).
- `tri`: **Showpiece** — Mole reveals the animated **A / Z / (A−Z) Formula Triangle** alongside the **Nuclear Symbol ᴬ_Z X** (`A` top, `Z` bottom; notes Edexcel Periodic Table places `Ar` above and `Z` below).
- `k39`: Rohan walks through the neutral potassium discovery example **³⁹₁₉K**: `Z = 19 → 19p⁺, 19e⁻`, neutrons `= 39 − 19 = 20n⁰`.
- `o16`: Cell checks oxygen **¹⁶₈O**: `8p⁺`, `16 − 8 = 8n⁰`, `8e⁻` (`2,6`) — locking **nuclide** (specific species defined by `A` and `Z`).

---

## 02 `isotopes`: Isotopes & weighted Ar calculations
**Layout & art:** Spotlight stage + confessionals; **Showpiece: Animated Isotope Twin Scale** comparing `³⁵₁₇Cl (75%)` and `³⁷₁₇Cl (25%)` balancing on a fulcrum at **Ar = 35.5**; Chlorine-35 vs Chlorine-37 side-by-side blueprint; Silicon 3-isotope card; Copper reverse-Ar algebra steps (`sci11Steps`).
- `def`: Dr Patel defines **isotopes** verbatim: atoms of the **same element** with the **same number of protons (`Z`)** but **different numbers of neutrons** (different `A`).
- `cltwins`: Mole puts **³⁵₁₇Cl** (`17p, 18n, 2,8,7`) and **³⁷₁₇Cl** (`17p, 20n, 2,8,7`) side by side (`sci11Compare`).
- `chem`: Mole explains **identical chemical properties** — both share the exact same electron configuration (`2,8,7`), and outer electrons control bonding and reactions.
- `phys`: Joule contrasts **slightly different physical properties** (density, rate of diffusion, melting point) caused by different atomic mass.
- `radio`: Cell introduces **stable vs radioactive isotopes (radioisotopes)**: unstable nuclei decay emitting radiation — **iodine-131** (thyroid treatment) and **carbon-14** (`¹⁴C`, `6p, 8n`, carbon dating) — noting `¹⁴C` still reacts identically to `¹²C`!
- `ardef`: Dr Patel defines **relative atomic mass (Ar)** — weighted mean mass of an atom relative to **1/12 of a carbon-12 atom** (unitless) — and mentions **Mr** (e.g. `Mr(H₂O) = 2 × 1 + 16 = 18`).
- `scale`: **Showpiece — Isotope Twin Scale!** Animated beam balance with 3× `³⁵Cl` blocks (`75%`) on the left pan and 1× `³⁷Cl` block (`25%`) on the right pan, fulcrum sliding smoothly to `35.5` with live calculation `(35 × 75 + 37 × 25) ÷ 100 = (2,625 + 925) ÷ 100 = 3,550 ÷ 100 = 35.5`!
- `check`: Joule shares two sanity checks: abundances MUST sum to `100%`, and the more abundant isotope pulls `Ar` closer to its own mass number.
- `si`: Rohan solves the 3-isotope Silicon trap (`²⁸Si 92.2%`, `²⁹Si 4.7%`, `³⁰Si 3.1%`): `(28 × 92.2 + 29 × 4.7 + 30 × 3.1) ÷ 100 = 2,810.9 ÷ 100 = 28.1` — warns NEVER forget `÷ 100` (giving `2811`) and NEVER divide by `3`!
- `cu`: Mole reveals the **Reverse `Ar` Algebra Hack** (`x` and `100 − x`) for Copper (`⁶³Cu`, `⁶⁵Cu`, `Ar = 63.5`): `(63x + 65(100 − x)) ÷ 100 = 63.5` → `6500 − 2x = 6350` → `2x = 150` → **75% ⁶³Cu, 25% ⁶⁵Cu**!

---

## 03 `shells`: Electron shells & Periodic Table links
**Layout & art:** Spotlight stage + confessionals; **Showpiece: Animated Orbiting Electron-Shell Bohr Diagram** stepping live through `2,4` (C) → `2,8,1` (Na) → `2,8,7` (Cl) → `2,8,8` (Ar) → rejecting `2,8,9` → `2,8,8,1` (K) → `2,8,8,2` (Ca) with live `Period = Shells / Group = Outer Electrons` badge!
- `caps`: Dr Patel defines **electronic configuration** and introduces the `2, 8, 8, 2` inside-out filling maxima for the first 20 IGCSE elements.
- `bohr1`: **Showpiece** — Mole runs the animated orbiting Bohr diagram through **Hydrogen (1)**, **Carbon (Z = 6: 2,4)**, and **Sodium (Z = 11: 2,8,1)** highlighting Shell 1 (max 2), Shell 2 (max 8), and the lone valence electron in Shell 3.
- `bohr2`: Mole advances the Bohr rings to **Chlorine (Z = 17: 2,8,7)** and **Argon (Z = 18: 2,8,8)** — a stable full outer shell (Group 0 noble gas; never write `2,8,8,0`!).
- `ktrap`: Rohan tries cramming the 19th electron into Shell 3 for **Potassium (`2,8,9`)** → red buzzer + shake! Mole enforces the **2,8,8 VIP Shell Cap**, popping the 19th electron out into Shell 4: **2,8,8,1**!
- `ca20`: Mole places the 20th electron into Shell 4 for **Calcium (Z = 20: 2,8,8,2)** — 4 shells, 2 outer electrons!
- `link`: Dr Patel locks the Periodic Table decoding rule (`sci11Steps` + Period/Group badges): **Period number = occupied shells**; **Group number (Groups 1–7) = outer-shell (valence) electrons**.
- `sim`: Joule explains why elements in the same group (e.g. Na `2,8,1` and K `2,8,8,1`) react similarly: identical number of **valence electrons** controlling bonding and ion formation.
- `sulphur`: Rohan decodes mystery configuration **2,8,6**: 3 shells → **Period 3**, last digit 6 → **Group 6** (never read the first digit!), total `2 + 8 + 6 = 16` → **Sulphur (S, Z = 16)**!

---

## 04 `ions`: Ion formation & nuclear symbol counting
**Layout & art:** Spotlight stage + confessionals; **Showpiece: Animated Electron-Transfer Ion Vault** locking the Nucleus (`Protons + Neutrons`) under a slamming `PROTONS NEVER MOVE!` stamp while an outer electron transfers from **Na (2,8,1)** to **Cl (2,8,7)** to form **Na⁺ (2,8)** and **Cl⁻ (2,8,8)**; Cation vs Anion compare card; 3-row P|N|E master calculator for `⁵⁶₂₆Fe²⁺`, `³¹₁₅P³⁻`, and `²⁷₁₃Al³⁺`.
- `def`: Dr Patel defines an **ion** (charged particle formed when an atom loses or gains electrons) and **noble gas configuration** (stable full outer shell).
- `vault`: **Showpiece — Electron-Transfer Ion Vault!** Heavy steel vault seals the nucleus; Mole stamps **PROTONS NEVER MOVE!** while an animated glowing electron jumps from Na (`2,8,1`) to Cl (`2,8,7`) forming `Na⁺` (`2,8`) and `Cl⁻` (`2,8,8`).
- `cat`: Mole explains **metal atoms lose outer electrons → positive ions (cations)**: `Na → Na⁺ + e⁻` (10e⁻), `Mg → Mg²⁺ + 2e⁻` (10e⁻), `Al → Al³⁺ + 3e⁻` (10e⁻); formula `electrons = Z − n`.
- `an`: Joule explains **non-metal atoms gain electrons → negative ions (anions)**: `Cl + e⁻ → Cl⁻` (`17 + 1 = 18e⁻`, `2,8,8`), `O + 2e⁻ → O²⁻` (`8 + 2 = 10e⁻`, `2,8`); formula `electrons = Z + n`, and `ion charge = protons − electrons`!
- `iso`: Dr Patel introduces **isoelectronic** species (same electron count/configuration): `S²⁻` (`16 + 2 = 18e⁻`) and `Ar` (`18e⁻`) are both `2,8,8`, yet they are **isoelectronic, NOT isotopes** (16 protons vs 18 protons!).
- `fe2`: Rohan builds the 3-row **Protons | Neutrons | Electrons** table on **⁵⁶₂₆Fe²⁺**: `Z = 26, A = 56` → **26 protons**, `56 − 26 = 30` **neutrons**, `26 − 2 = 24` **electrons**!
- `p3`: Cell counts **³¹₁₅P³⁻**: `Z = 15, A = 31` → **15 protons**, `31 − 15 = 16` **neutrons**, `15 + 3 = 18` **electrons** (`2,8,8`)!
- `al3`: Mole wraps with **²⁷₁₃Al³⁺**: **13 protons**, `27 − 13 = 14` **neutrons**, `13 − 3 = 10` **electrons** (`2,8`, matches neon) — 3+ means LOST 3 negative electrons!

---

## 05 `matter`: Elements, compounds & mixtures
**Layout & art:** Spotlight stage + confessionals; animated 3-panel **Particle Picture Comparator** (Element vs Compound vs Mixture) + **Showpiece: Iron + Sulphur Magnet Test** (before heating: magnet lifts grey iron filings out of yellow sulphur powder → MIXTURE; after Bunsen heating: grey solid FeS ignores magnet → COMPOUND!) + 2-question classification flowchart.
- `intro`: Dr Patel introduces the three ways atoms build matter: **elements**, **compounds**, and **mixtures**.
- `elem`: Mole defines an **element** (only **one type of atom**, same `Z`; cannot be broken down simpler chemically, e.g. `Fe`, `He`, `Na`) over the animated Element particle box.
- `mol`: Dr Patel clarifies **molecule** (two or more atoms chemically bonded): **O₂** and **S₈** are molecules containing only ONE type of atom, so they are STILL **elements**, NOT compounds!
- `comp`: Mole defines a **compound** (**two or more different elements chemically bonded in a fixed ratio**, new properties: `H₂O` liquid from two gases; `NaCl` safe white salt from reactive sodium + poisonous green chlorine; separated ONLY by **chemical reaction** like electrolysis or thermal decomposition).
- `mix`: Cell defines a **mixture** (**two or more substances mixed, NOT chemically bonded**, any variable proportion, original properties kept, separated by **physical methods**: filtration, distillation, crystallisation, chromatography; examples: **air**, **sea water**, and metal **alloys** like **steel** and **brass**!).
- `fesm1`: **Showpiece (Part 1) — Iron + Sulphur Magnet Test (Before Heating):** Animated magnet sweeps over iron filings + sulphur powder in a dish and lifts the iron specks cleanly away → **MIXTURE** (no bonds, magnetism kept, physical separation).
- `fesm2`: **Showpiece (Part 2) — After Strong Heating:** Animated `bunsen()` heats the dish to form grey **iron(II) sulphide (FeS)**; the magnet passes right over with ZERO pull → **COMPOUND** (chemically bonded in fixed ratio, brand-new non-magnetic properties).
- `flow`: Rohan locks the two-question test: (1) More than one type of atom? No → **Element**. (2) Chemically bonded in a fixed ratio? Yes → **Compound**; No → **Mixture**!

---

## 06 `recap`: Save yourself some marks (`short: "★"`)
**Layout & art:** Lab S1 + rapid character confessionals; 4 stacked memory-hook cards + 6 red-tabbed examiner-trap cards directly from `memoryPitfalls.ts`.
- `intro`: Dr Patel frames 4 hooks + 6 Edexcel 4CH1 traps.
- `hooks`: Rohan stacks the 4 hooks: `A / Z / A−Z` triangle · Reverse `Ar` `x & (100 − x)` hack · `Count shells = Period; Last number = Group` (`2,8,8,2`) · `n+` Cation = LOST `n` electrons (`PROTONS NEVER MOVE!`).
- `t1`–`t6`: Six rapid confessional traps covering isotopes proton/neutron swap, isotope chemical properties, electron mass vs charge (`−1` charge vs `1/1836` mass), forgetting `÷ 100` / dividing by `3` in `Ar`, Potassium `2,8,9` → `2,8,8,1`, and changing protons for ions / calling `O₂` a compound.

---

## 07 `quiz`: Quick-fire quiz (`short: "?"`)
**Layout & art:** `sci11QuizScene(S, ...)` with 5 questions (`pause: 4.0` countdown ring each), outro card hidden before stinger, and bespoke **2, 8, 8 VIP Shell Lounge Unlocked** stinger panel.
- `intro`: Rohan introduces 5 rapid Atomic Structure questions.
- `q1`/`a1`: Particle counts in **²⁷₁₃Al³⁺** (`13p, 14n, 10e⁻`).
- `q2`/`a2`: Why **³⁵Cl** and **³⁷Cl** have identical chemical properties (same electron configuration `2,8,7`).
- `q3`/`a3`: Boron weighted `Ar`: `20% ¹⁰B + 80% ¹¹B` → `(200 + 880) ÷ 100 = 10.8`.
- `q4`/`a4`: Electronic configuration **2,8,8,1** → Period 4, Group 1, Potassium (K).
- `q5`/`a5`: Is **O₂** an element, compound, or mixture? **Element** (molecule made of only one type of atom).
- `outro`: Dr Patel sends learners to **Practise** (Quick check, flashcards, drills, AI-marked exam questions).
- `sting1`/`sting2`: Mole unlocks the `2, 8, 8` VIP Shell Lounge; Rohan jokes he feels so positive he must have gained two protons — catches himself: "wait, **LOST two negative electrons**!"
