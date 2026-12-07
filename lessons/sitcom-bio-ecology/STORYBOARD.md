# Storyboard — Lab Notes Live, Ep 14: "The 10% Energy Tax" (`sitcom-bio-ecology`)

**Show:** *Lab Notes Live* (Year 11 IGCSE Science · Edexcel 4BI1 · 4.1–4.18B & 5.1–5.20B)
**Cast:** Rohan (`rohan`), Dr Patel (`dr_patel`), Cell (`cell`), Mole (`mole`), Joule (`joule`), Narrator (`narr`)
**Sets:** `sci11Room` (Lab S1), `sci11StageBg` (Dark Spotlight Stage), `sci11Conf` (Confessional booth), `sci11Title` (Show Title Card), `sci11QuizScene` (Game Show Quiz Stage).

---

## 00 `cold`: The 10% Energy Tax (card: False)
Layout: Lab S1 opening -> Rohan's 3 fieldwork errors card -> Dr Patel confiscating the flying quadrat (`0 / 3 FLYING QUADRAT ALERT` stamp + camera shake) -> Confessional beats for Cell, Joule, Mole -> Episode 14 Title Card with full cast.
- `open`: Lab S1 wide zoom-in + location pill (`Lab S1 · Singapore · Edexcel 4BI1 Ecology`).
- `rohan1`: Rohan smug on left; blue card listing his 3 blunders (blindfolded shoulder quadrat throw, `Fox → Rabbit → Grass` backwards arrow, "fertiliser poisons fish + algae eat O₂").
- `patel1`: Dr Patel deadpan on left, Rohan shocked on right; animated red stamp `0 / 3  DROP THAT QUADRAT!` slams in with camera shake.
- `cell1`: Cell confessional; bespoke **Food-Chain Arrow & Random Grid Fix** panel showing glowing `Grass → Rabbit → Fox` energy-transfer arrows + X–Y coordinate grid replacing shoulder throw.
- `joule1`: Joule confessional; **10% Energy Tax Warning** card (`~90% lost per trophic level → apply ×0.1 at EACH arrow!`).
- `mole1`: Mole confessional; **Decomposing Bacteria & Nitrogen Squad** teaser card.
- `title`: Full `sci11Title('Episode 14: The 10% Energy Tax')` with all 5 cast icons lined up along the bottom.

## 01 `ecosystems`: Ecosystems, populations & sampling
Layout: Lab S1 -> Dark stage (`sci11StageBg`) showcasing 3 bespoke animated visuals: Nested Ecology Hierarchy + Biotic/Abiotic Split, Animated Sigmoid Growth Curve, and **SHOWPIECE: Random Quadrat Grid Estimator + Belt Transect**.
- `vocab`: Dr Patel in Lab S1; concentric nested ecology diagram revealing **Habitat** (place/address) & **Population** (ONE species: oak trees).
- `comm`: Cell on stage; outer rings light up for **Community** (MANY species: oak + squirrels + birds + fungi) + **Ecosystem** (Community + Abiotic environment).
- `factors`: Mole on stage; `sci11Compare` two-column card separating **ABIOTIC (Non-Living)** (light, temp, pH, water, minerals, O₂) vs **BIOTIC (Living)** (competition, predation, parasitism, mutualism).
- `niche`: Cell on stage; Habitat vs Niche Limpet card (`Address = Rocky Shore` vs `Occupation = Grazing algae at high tide`).
- `sigmoid` & `carry`: **Bespoke Animated Sigmoid Population Growth Curve** drawing smoothly from **Lag Phase** -> **Log (Exponential) Phase** -> **Stationary Plateau** meeting dashed gold **Carrying Capacity** line (`Birth Rate = Death Rate`, density-dependent factors callouts).
- `quadrat`, `math1`, `math2`: **SHOWPIECE: Animated Random Quadrat Grid Estimator!** A 20 m × 10 m (`200 m²`) meadow grid with X and Y tape-measure axes; random `(x, y)` coordinates blink as `0.5 m × 0.5 m = 0.25 m²` quadrat frames pop onto the field, counting daisies (mean = `6`), then live formula steps animate: `200 ÷ 0.25 = 800 quadrats` → `6 × 800 = 4,800 daisies` (cross-checked by `6 ÷ 0.25 = 24/m² × 200 = 4,800`).
- `transect`: **Animated Rocky-Shore Belt Transect** showing sea-to-land gradient, gold tape measure, 4 evenly spaced emerald quadrats, and `Random = Abundance · Transect = Gradient` footer.

## 02 `energy`: Food webs, pyramids & the 10% tax
Layout: Lab S1 -> Dark stage featuring **Food Web & Trophic Cascade**, **SHOWPIECE 1: 10% Energy Loss Sankey Funnel (200,000 → 20 kJ)**, and **SHOWPIECE 2: Inverted Oak-Tree Pyramid of Numbers vs Upright Biomass vs Always-Upright Energy Pyramid**.
- `sun` & `chain`: Animated Sun (`kit.js` `sun()`) beaming energy into a **Trophic Level Ladder** (`TL1 Producer: Grass → TL2 Primary: Rabbit → TL3 Secondary: Fox → TL4 Tertiary: Eagle`) with pulsing energy sparks travelling strictly along arrows.
- `web`: Expanded **Food Web & Trophic Cascade** diagram (Grass → Rabbit / Caterpillar / Vole → Fox / Thrush) showing rabbits crossed out -> grass rising + foxes pivoting to voles, plus Decomposers mineral-recycling badge.
- `losses` & `short`: **SHOWPIECE 1: 10% Energy Loss Sankey Funnel** — wide golden 100% input bar splitting into a slim glowing 10% emerald stream continuing upward while 90% branches off as animated heat waves (`heatWaves()`, Respiration/Movement), Egestion (Faeces), Excretion (Urea), and Uneaten Parts; footer explains why chains stop at 3–5 links.
- `tax` & `chainmath`: Formula card `% transfer = (Next ÷ Previous) × 100` (`9,000 ÷ 90,000 × 100 = 10%`) transitioning into the live 5-step **Clover → Hawk 10% Tax Cascade**: `200,000 kJ → 20,000 kJ → 2,000 kJ → 200 kJ → 20 kJ` (with red crossed-out `✗ 20,000 kJ` trap badge).
- `numbio`, `biomass`, `pyrE`: **SHOWPIECE 2: Triple Ecological Pyramid Comparison!** Side-by-side animated SVG:
  1. **Pyramid of Numbers (Inverted!):** tiny narrow base (`1 Oak Tree`) -> huge wide bar (`1,000 Caterpillars`) -> small top (`20 Birds`).
  2. **Pyramid of Biomass (Dry Mass):** huge upright Oak Tree base -> narrower Caterpillars -> Birds (+ mini inset note: aquatic phytoplankton high turnover can invert snapshot).
  3. **Pyramid of Energy (`kJ/m²/yr`):** glowing golden **ALWAYS UPRIGHT** 4-tier pyramid (`10,000 → 1,000 → 100 → 10 kJ/m²/yr`).

## 03 `cycles`: Carbon, nitrogen & water cycles
Layout: Lab S1 -> Dark stage featuring **Animated Carbon Cycle Loop**, **SHOWPIECE: Nitrogen Cycle 4-Bacteria Squad Loop**, and **Animated Water Cycle Strip**.
- `matter`: Energy (one-way arrow to heat) vs Matter (glowing infinite recycling ring) split card.
- `cphoto` & `creturn`: **Animated Carbon Cycle Loop** — top sky box `CO₂ in Atmosphere`, ONE bright green downward arrow (`ONLY Photosynthesis removes CO₂!`) to Plants/Algae, feeding Animals, Decomposers, and Underground Fossil Fuels (`Fossilisation`), with THREE glowing upward return arrows (`Respiration`, `Decomposer Respiration`, `Combustion`).
- `nintro`, `nfix`, `ndecomp`, `nnit`, `ndenit`: **SHOWPIECE: Animated Nitrogen Cycle 4-Bacteria Squad Loop!** Top cloud `78% N₂ Gas (Unusable by Leaves)` + animated lightning bolt (`bolt()`). Four numbered glowing squad nodes light up in sync with narration:
  - Squad 1 (Emerald): **Nitrogen-Fixing** (*Rhizobium* root nodules / *Azotobacter*): `N₂ → NH₄⁺`.
  - Squad 2 (Amber): **Decomposers / Putrefying**: `Dead proteins / urea → NH₄⁺` (Ammonification).
  - Squad 3 (Sky): **Nitrifying** (aerated soil): `NH₄⁺ → NO₂⁻ → NO₃⁻` (Plant assimilation → Amino acids & proteins).
  - Squad 4 (Crimson Villain, pulsing): **Denitrifying** (waterlogged anaerobic soil): `NO₃⁻ → N₂` (drains soil fertility!).
- `water`: **Animated Water Cycle Cross-Section** (blue sea, green tree, rising blue evaporation & green transpiration arrows -> grey condensing cloud -> animated rain dashes -> surface run-off & groundwater percolation).

## 04 `impacts`: Eutrophication, climate & deforestation
Layout: Dark stage featuring **SHOWPIECE: 6-Stage Animated Eutrophication Pond Sequence**, **Deforestation 4-Pillar Board**, and **Enhanced Greenhouse Effect vs Acid Rain & Micro-plastics**.
- `eut1`, `eut2`, `eut3`, `eut4`: **SHOWPIECE: 6-Stage Animated Eutrophication Pond Cross-Section!**
  - Stage 1 (`eut1`): Green farm bank + rainwater leaching `NO₃⁻ / PO₄³⁻` dots into clear blue pond with healthy green pondweed and 3 swimming fish; Dissolved O₂ gauge at 95%.
  - Stage 2 (`eut2`): Thick bright-green **Algal Bloom** blanket spreads across water surface; yellow sunlight beams bounce off and stop above the dark bottom.
  - Stage 3 (`eut3`): Submerged plants turn brown and wilt; purple/gold **Aerobic Decomposing Bacteria** swarm around dead plants, multiplying rapidly while Dissolved O₂ meter plunges from 95% down to 12%!
  - Stage 4 (`eut4`): Fish flip upside-down as red `DEOXYGENATION` alert flashes + bold examiner stamp: `AEROBIC DECOMPOSING BACTERIA USE UP O₂ — NOT ALGAE!`.
- `defo`: **Deforestation 4-Consequence Grid** (`1. CO₂ Up / Lost Sink`, `2. Soil Erosion & Leaching`, `3. Less Transpiration / Rain Disrupted`, `4. Habitat & Biodiversity Loss`).
- `ghg` & `ghgtrap`: **Animated Enhanced Greenhouse Effect Diagram** — Earth surface radiating wavy red outgoing **infrared** rays absorbed & re-radiated back by `CO₂`, `CH₄`, `H₂O` layer (`✗ NOT O₂/N₂`, `✗ NOT Ozone Hole`).
- `acid` & `plastic`: `sci11Compare` splitting **Acid Rain (`SO₂ + NOₓ` — NOT CO₂)** vs **Plastic Pollution (Non-biodegradable micro-plastics bioaccumulating up food chains)**.

## 05 `biotech`: Sustainability, farming & GM biotech
Layout: Dark stage featuring **Sustainability & Glasshouse/Pest Dashboard**, **Fish Farming 6-Pillar Blueprint**, **Animated Fermenter & Yoghurt Temp Gauge**, and **SHOWPIECE: Animated GM Recombinant Plasmid Splicer**.
- `sustain`: Sustainable Fishing (Quotas, Larger Mesh Size, Closed Seasons) + Sustainable Forestry (Replanting, Selective Cutting) + Recycling summary panel.
- `glass` & `pest`: **Glasshouse Limiting-Factors Panel** (Heater + Paraffin CO₂ lifting 0.04% + Lights + NPK) -> `sci11Compare` **Chemical Pesticides** vs **Biological Control (Ladybirds)**.
- `fish`: **Fish Farming 6-Pillar Blueprint** with big highlighted contrast: **INTRAspecific (Same Species → Sort by Size)** vs **INTERspecific (Birds/Seals → Overhead Nets)** + O₂ aerator, cleaner wrasse/antibiotics, waste flush, frequent high-protein feed.
- `yeast`, `yoghurt`, `ferm`: **Animated Yoghurt Temp Sequence (`85–90 °C → 45 °C` *Lactobacillus* `Lactose → Lactic Acid`) + Industrial Fermenter Cross-Section** (spinning paddles, rising sterile air bubbles via `bubbles()`, pH probe, glowing blue **Water Cooling Jacket** removing respiration heat so enzymes never denature).
- `gmins`, `gmlig`, `gmcrop`: **SHOWPIECE: Animated GM Insulin Plasmid Splicing Diagram!** Scissors icon (`Same Restriction Enzyme`) cuts human insulin gene + circular plasmid revealing complementary **Sticky Ends** -> Glue icon (`DNA Ligase`) seals **Recombinant Plasmid** -> drops into *E. coli* bacterium -> fermenter -> pure human insulin (+ transgenic cloning mini-strip & GM crop Benefits vs Concerns compare card on `gmcrop`).

## 06 `recap`: Save yourself some marks (`short: "★"`)
Layout: Lab S1 -> Confessional booth rapid-fire examiner traps.
- `intro`: Gold title banner (`SAVE YOURSELF SOME MARKS · 4 Hooks + 6 Traps`).
- `hooks`: 4 staggered tick cards (10% Tax & Arrows, 4-Bacteria Nitrogen Squad, 6-Step Eutrophication, GM Cut-Glue-Grow & Yoghurt/Cooling Jacket).
- `t1`..`t6`: 6 confessional red-tabbed `TRAP 1`..`TRAP 6` cards pairing ✗ misconception with ✓ mark-scheme wording across Dr Patel, Cell, Joule, Cell, Rohan, Mole.

## 07 `quiz`: Quick-fire quiz (`short: "?"`)
Layout: `sci11QuizScene(S, ...)` with 5 timed IGCSE questions (`pause: 4.0` countdown ring) + outro card hidden before `sting1`, revealing bespoke callback stinger panel (`RANDOM QUADRAT PERMIT APPROVED · 5 / 5 · ZERO SHOULDER THROWS!`).
