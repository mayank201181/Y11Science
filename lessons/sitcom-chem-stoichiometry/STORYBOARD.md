# Storyboard — Lab Notes Live, Ep 19: One Mole to Rule Them All (`chem-stoichiometry`)

**Show:** Lab Notes Live (Year 11 IGCSE Science · Edexcel 4CH1 · 1.25–1.36C)
**Episode:** 19 — Stoichiometry & The Mole (Mole's Signature Episode!)
**Cast:** Rohan (`rohan`), Dr Patel (`dr_patel`), Cell (`cell`), Mole (`mole` — headline star!), Joule (`joule`), Narrator (`narr`).
**Kit:** `["sitcom", "sci11"]` + `engine/kit.js` (`flask`, `beaker`, `bunsen`) + `engine/lib.js` (`bubbles`, `arrow`, `chip`, `tick`, `cross`, `ring`, `ball`, `glow`).
**Stage:** `1200 × 750`, keeping top-left (`x < 560, y < 100`) clear for the chapter tag.

---

## 00_cold: One Mole to Rule Them All (No chapter card)
**Layout & Art:** Lab S1 room (`sci11Room`) → confessionals (`mole`, `joule`, `cell`) → `sci11Title` Episode 19 card with all five cast lined up below.
- `open`: Lab S1 wide establisher; teal pill badge `Lab S1 · Singapore · Edexcel 4CH1 · MOLE'S SIGNATURE EPISODE`.
- `rohan1`: Rohan smug on left; `ROHAN'S STOICHIOMETRY SHEET` card on right showing 4 blunders: (1) `H₂O → H₂O₂` subscript edit, (2) `Mr(2H₂O) = 36`, (3) `25 cm³ × 0.2 = 5.0 mol` in one pipette, (4) `115% yield`.
- `patel1`: Dr Patel deadpan on left, Rohan shocked on right; red stamp `0 / 4  ÷ 1000 ALARM!` slams down with screen shake (`d.shake`).
- `mole1`: **SHOWPIECE PREVIEW** — Mole confessional; glowing golden-purple **Mole Spotlight Emblem** (`6.02 × 10²³ · n = m ÷ Mr · V = n × 24 dm³ · n = c × V`) rotates gently as Mole finally gets the headline episode!
- `mole2`: Mole still smug; `MOLE'S GOLDEN ROAD-MAP` card: `Convert to moles → Mole ratio → Convert back` with zero coefficients stuffed into `Mr`.
- `joule1`: Joule confessional; `UNITS FIRST — ÷ 1000 ALARM` card flashing `25 cm³ ÷ 1000 = 0.025 dm³` (`n = 0.005 mol`, never 5.0 mol!).
- `cell1`: Cell confessional; `GLUCOSE & FERTILISER CHECK` card contrasting empirical `CH₂O` vs molecular `C₆H₁₂O₆` and flagging BOTH nitrogen atoms in `NH₄NO₃` (`35.0% N`).
- `title`: Full `sci11Title('Episode 19: One Mole to Rule Them All')` with all 5 cast bobbing along the bottom.

---

## 01_molehub: Equations, Mr & the Mole Central Hub
**Layout & Art:** Lab S1 room → spotlight stage (`sci11StageBg`) with cast on left (`x ≈ 205`) and bespoke chemistry panels on right (`x ≈ 780`).
- `stoich`: Dr Patel in Lab S1; `BALANCING & CONSERVATION OF MASS` card showing `4Fe(s) + 3O₂(g) → 2Fe₂O₃(s)`, state symbols `(s)(l)(g)(aq)`, and red cross over editing subscripts (`H₂O → H₂O₂ ✗`).
- `ionic`: Mole on stage; animated **Spectator Ion Cancellation** panel showing full ionic `Ba²⁺(aq) + 2Cl⁻(aq) + 2Na⁺(aq) + SO₄²⁻(aq) → BaSO₄(s) + 2Na⁺(aq) + 2Cl⁻(aq)` with animated strike-throughs cancelling `2Na⁺` and `2Cl⁻` to reveal net ionic `Ba²⁺(aq) + SO₄²⁻(aq) → BaSO₄(s)`.
- `armr`: Dr Patel on stage; `Ar & Mr DEFINITIONS` card defining `Ar` (weighted mean relative to `1/12` of carbon-12, dimensionless) and `Mr` (sum of `Ar` in one formula unit).
- `mrcalc`: Mole on stage; 3-row **Mr Breakdown Panel** stepping through `Mr(H₂O) = 18`, `Mr(CaCO₃) = 100`, and bracket-trap `Mr(Al₂(SO₄)₃) = 54 + 3×96 = 342`.
- `pctn`: Cell confessional; **NH₄NO₃ Two-Nitrogen Spotlight** panel highlighting BOTH `N` atoms (`2 × 14 = 28`, `28 ÷ 80 × 100 = 35.0%`, red cross over `17.5%`).
- `avog`: Mole on stage; `THE MOLE & AVOGADRO CONSTANT` card showing `1 mol = 6.02 × 10²³ particles` and why molar mass `M (g/mol)` numerically equals `Mr`.
- `hub1`: **SHOWPIECE — MOLE CENTRAL HUB (Animated 4-Spoke Radial Diagram)** — glowing violet `MOLES (n)` core at centre with 4 animated directional spokes extending outwards:
  - Top-Left: **MASS (g)** (`÷ M` in, `× M` out)
  - Top-Right: **PARTICLES** (`÷ 6.02×10²³` in, `× 6.02×10²³` out)
  - Bottom-Left: **GAS VOL (dm³)** (`÷ 24` in, `× 24` out at r.t.p.)
  - Bottom-Right: **SOLUTION** (`n = c × V` with `cm³ ÷ 1000` alarm tag!)
- `hub2`: Rohan on stage with Mole Central Hub highlighting the Mass spoke live: `2.24 g Fe ÷ 56 = 0.04 mol Fe` and Mole Triangle (`m` over `n × M`).
- `hub3`: Joule on stage with Mole Central Hub highlighting the Particles spoke live: `9.0 g H₂O ÷ 18 = 0.50 mol` → `0.50 × 6.02×10²³ = 3.01 × 10²³` molecules!

---

## 02_masses: Reacting masses, limiting & % yield
**Layout & Art:** Spotlight stage with two major bespoke diagrams (3-Step Reacting-Mass Bridge + Limiting Reactant Bottleneck) plus `% yield` and `% purity` step panels.
- `bridge`: **SHOWPIECE 1 — 3-Step Reacting-Mass Bridge** — 4 connected glowing boxes (`Mass (g) → Moles Known → Moles Wanted → Mass (g)`) linked by animated arrows (`÷ Mr`, `× ratio`, `× Mr`) for `2H₂ + O₂ → 2H₂O`.
- `waterex`: Mole walks `8 g H₂` live across the 3-step bridge: `8 ÷ 2 = 4 mol H₂` → `2:2 (1:1)` → `4 mol H₂O` → `4 × 18 = 72 g H₂O`!
- `coefftrap`: Rohan tries `Mr(2H₂O) = 36`; giant red stamp **`DON'T INCLUDE COEFFICIENTS IN Mr!`** slams across the bridge with screen shake (`d.shake`), flashing `Mr(H₂O) = 18 ✓` vs `36 ✗`.
- `limdef`: Dr Patel defines **limiting reactant** (runs out first, sets max product) vs **excess reactant** (left over) and the rule: **divide moles by coefficient — smallest wins!**
- `limbot`: **SHOWPIECE 2 — Limiting Reactant Reaction Bottleneck** (`N₂ + 3H₂ → 2NH₃` with `1 mol N₂` & `4 mol H₂`): animated hopper bars drain side by side (`N₂: 1 ÷ 1 = 1.00 LIMITING!` empties first while `H₂: 4 ÷ 3 = 1.33 EXCESS` still has `1 mol` left over!).
- `fetrap`: Joule exposes the **Gram-Mass Trap** (`Fe + S → FeS`, `4.00 g Fe` vs `3.20 g S`): compare card showing `4.00 g > 3.20 g` yet `n(Fe) = 4.00 ÷ 56 = 0.0714 mol < n(S) = 3.20 ÷ 32 = 0.100 mol` → **Fe is limiting**!
- `yielddef`: Dr Patel defines **percentage yield** `= (actual ÷ theoretical) × 100%` (always ≤ 100% if pure & dry) and lists 4 loss causes (reversible, side reactions, mechanical loss, impure reagents).
- `yieldex`: Mole steps through `8.0 g CaCO₃ → CaO + CO₂`: `0.080 mol CaO × 56 = 4.48 g` theoretical; `3.92 g` actual → `(3.92 ÷ 4.48) × 100 = 87.5%`.
- `purityex`: Rohan steps through **percentage purity** (`5.00 g` impure `CaCO₃` releasing `0.0400 mol CO₂` → `0.0400 × 100 = 4.00 g` pure → `(4.00 ÷ 5.00) × 100 = 80.0%`).

---

## 03_empirical: Empirical, molecular & hydrated salts
**Layout & Art:** Spotlight stage with animated 4-row Empirical Formula Table, Glucose Molecular Multiplier, bespoke MgO Crucible + `bunsen()` burner practical, and Hydrated Salt dehydration balance.
- `defs`: Dr Patel compares **empirical formula** (simplest whole-number ratio) vs **molecular formula** (actual atom count; whole-number multiple) using `sci11Compare`.
- `table1`: **SHOWPIECE — Empirical Formula 4-Row Animated Table** for `40.0% C`, `6.7% H`, `53.3% O`: Row 1 `% / mass`, Row 2 `÷ Ar (12, 1, 16)` with bright warning badge `USE Ar(O) = 16 — NEVER Mr(O₂) = 32!`, yielding `3.33 : 6.7 : 3.33`.
- `table2`: Table reveals Row 3 `÷ smallest (3.33)` → `1 : 2 : 1` and Row 4 `Empirical formula = CH₂O` plus rounding rule box (`×2 if .5`, `×3 if .33`).
- `molec`: Cell steps through `EFM(CH₂O) = 12 + 2 + 16 = 30`, `n = Mr ÷ EFM = 180 ÷ 30 = 6` → `CH₂O × 6 = C₆H₁₂O₆ (glucose)` with glowing `molGlucose()` hexagon!
- `cruc1`: **MgO Crucible Practical Panel** using `kit.js` `bunsen()` flame + animated ceramic crucible with lifting lid and rising white smoke puffs! Motto chip: `Peek for O₂, shut for smoke, heat to constant mass!`.
- `cruc2`: Split comparison of the two Edexcel 1.33 errors: (a) white `MgO` smoke escaping → final mass too low → apparent `O₂` mass too low; (b) lid kept shut → no `O₂` enters → unreacted `Mg` remains → reheat & reweigh to **constant mass**!
- `hyddef`: Dr Patel introduces **water of crystallisation** (`salt·xH₂O`) and **hydrated** (blue `CuSO₄·xH₂O`) → heated → **anhydrous** (white `CuSO₄`) crystals.
- `hydex`: Mole animates the `CuSO₄·xH₂O` dehydration calculation: `6.25 g − 4.00 g = 2.25 g H₂O`; `n(CuSO₄) = 4.00 ÷ 160 = 0.0250 mol`; `n(H₂O) = 2.25 ÷ 18 = 0.125 mol`; ratio `1 : 5` → **`CuSO₄·5H₂O`**!

---

## 04_gases: Molar gas volume & 24 dm³ balloons
**Layout & Art:** Spotlight stage with animated inflating trio of `24 dm³` gas balloons, `CaCO₃` decomposition pipeline, and Avogadro's Law gas-volume shortcut with liquid-water state-symbol warning.
- `rtp`: Mole introduces **molar gas volume** at **r.t.p. (25 °C, 1 atm)** = **24 dm³/mol** (`24,000 cm³/mol`), noting `1 dm³ = 1 litre = 1,000 cm³` and IGCSE uses r.t.p. (`24`), not STP (`22.4`).
- `balloons`: **SHOWPIECE — Animated 24 dm³ Balloon Trio** — three colourful balloons (`1 mol H₂ = 2 g`, `1 mol O₂ = 32 g`, `1 mol CO₂ = 44 g`) inflate synchronously to the exact same `24 dm³` reference line, illustrating **Avogadro's law**!
- `gasform`: Joule shows the clean two-way gas triangle (`V (dm³) = n × 24`, `n = V (dm³) ÷ 24`, `n = V (cm³) ÷ 24,000`).
- `caco3`: Rohan works through `CaCO₃(s) → CaO(s) + CO₂(g)` for `10 g CaCO₃` (`Mr = 100`): `10 ÷ 100 = 0.1 mol` → `0.1 mol CO₂` → `0.1 × 24 = 2.4 dm³`!
- `avoshort`: Mole reveals **Avogadro's law gas-volume shortcut**: for gases only, mole ratio = volume ratio — skip moles completely!
- `methane`: Animated gas-bar panel for `CH₄(g) + 2O₂(g) → CO₂(g) + 2H₂O(l)`: `50 cm³ CH₄` + `100 cm³ O₂` → `50 cm³ CO₂`.
- `liqtrap`: Dr Patel zooms in on `2H₂O(l)` with a flashing amber badge: **`H₂O(l) IS LIQUID AT r.t.p. — DO NOT COUNT AS GAS VOLUME!`**

---

## 05_titration: Concentration & titration burette maths
**Layout & Art:** Spotlight stage with concentration conversion cards, Rohan's `÷ 1000` Pipette Alarm, **SHOWPIECE Animated Titration Burette + Conical Flask (`flask()` + dripping acid + indicator colour shift)**, 1:1 HCl/NaOH calculation, and 1:2 diprotic `H₂SO₄` trap.
- `concdef`: Dr Patel defines **concentration** in `mol/dm³` (`c = n ÷ V`, `n = c × V` with `V` in `dm³`) and `g/dm³` (`c(g/dm³) = c(mol/dm³) × M`).
- `concex`: Mole works `0.250 mol/dm³ NaOH` (`M = 40`): `× 40 = 10.0 g/dm³`; making `500 cm³` (`0.500 dm³`) needs `n = 0.250 × 0.500 = 0.125 mol` → `0.125 × 40 = 5.0 g`.
- `alarm`: Rohan confesses `0.2 × 25 = 5.0 mol`; Joule triggers the flashing **`÷ 1000` CONVERTER ALARM** with screen shake: `25 cm³ ÷ 1000 = 0.025 dm³` → `n = 0.2 × 0.025 = 0.005 mol`!
- `titdef`: **SHOWPIECE — Animated Titration Burette & Conical Flask (`kit.js` `flask()`)** — acid level drops smoothly inside the graduated burette, amber drops fall into the swirling `NaOH + indicator` conical flask, shifting smoothly to pink at the **equivalence point**, with live `÷ 1000` digital display panel!
- `concord`: Dr Patel explains **concordant results** (within `0.10 cm³`) and discarding the rough titre to reduce random error; burette table highlights `18.60` & `18.60 cm³` ✓ vs rough `19.40 cm³` ✗.
- `hcl1`: Mole steps through `HCl + NaOH → NaCl + H₂O`: `n(HCl) = 0.100 × (18.60 ÷ 1000) = 0.00186 mol` (live `÷ 1000` dial lights up!).
- `hcl2`: Rohan finishes `1:1` ratio → `n(NaOH) = 0.00186 mol`; `c(NaOH) = 0.00186 ÷ (25.0 ÷ 1000) = 0.00186 ÷ 0.0250 = 0.0744 mol/dm³`!
- `h2so4`: **Diprotic H₂SO₄ 1:2 Trap Panel** (`H₂SO₄ + 2NaOH → Na₂SO₄ + 2H₂O`): `20.0 cm³` of `0.100 mol/dm³ H₂SO₄` → `0.00200 mol`; **× 2** → `0.00400 mol NaOH`; `÷ 0.0250 dm³` = **`0.160 mol/dm³`** (`× 40 = 6.40 g/dm³`)!
- `backtit`: Cell summarises **back-titration** (react excess reagent with an insoluble or slow sample, then titrate the leftover reagent to find what reacted).

---

## 06_recap: Save yourself some marks
**Layout & Art:** Lab S1 room for banner & 4 stacked green/sky/gold/violet memory-hook cards, then rapid confessional rotation (`joule`, `mole`, `dr_patel`, `cell`, `rohan`, `mole`) for 6 Edexcel 4CH1 examiner traps.
- `intro`: Dr Patel banner card.
- `hooks`: Rohan stacks 4 memory hooks: (1) Mole Central Hub 4 equations, (2) 3-Step Bridge (no coefficients in `Mr`), (3) MgO Crucible motto, (4) Hydrated salt `mass lost ÷ 18`.
- `t1`–`t6`: Confessional Trap 1 (`÷ 1000` pipette), Trap 2 (coefficients in `Mr` / editing subscripts), Trap 3 (limiting reactant by mass instead of `moles ÷ coeff`), Trap 4 (`Ar(O)=16` not `32`, & 2 N in `NH₄NO₃`), Trap 5 (1:2 diprotic `H₂SO₄` & concordant titres within `0.10 cm³`), Trap 6 (`% yield = actual ÷ theoretical`, never > 100%).

---

## 07_quiz: Quick-fire quiz + stinger
**Layout & Art:** `sci11QuizScene(S)` rotating sunburst stage + 5 rapid IGCSE questions (`q1`–`q5`, each with `pause: 4.0` countdown ring) + `outro` card (hidden cleanly before `sting1`) + Golden Avogadro Badge stinger panel.
- `q1`/`a1`: `11.0 g CO₂` (`Mr = 44`) → `0.25 mol` & `6.0 dm³` at r.t.p.
- `q2`/`a2`: `N₂ + 3H₂ → 2NH₃`, `2.0 mol N₂` & `3.0 mol H₂` → `H₂` limiting (`3.0 ÷ 3 = 1.0 < 2.0 ÷ 1`).
- `q3`/`a3`: Empirical `CH₂` (`EFM = 14`), `Mr = 56` → `n = 4` → `C₄H₈`.
- `q4`/`a4`: Theoretical `25.0 g`, actual `20.0 g` → `% yield = 80%`.
- `q5`/`a5`: `25.0 cm³` of `0.200 mol/dm³ H₂SO₄` neutralises `50.0 cm³ NaOH` (`1:2`) → `c(NaOH) = 0.200 mol/dm³`.
- `outro`: Dr Patel points students to **Practise**.
- `sting1`–`sting2`: Mole awards Rohan the Golden Avogadro Badge; Rohan celebrates with `25 cm³` of bubble tea — immediately correcting it to `0.025 dm³` so Joule's alarm stays quiet!
