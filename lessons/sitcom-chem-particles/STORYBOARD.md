# Storyboard — Lab Notes Live, Episode 15: "No Covalent Bonds Were Harmed"
**Topic:** `chem-particles` · States of Matter & Particles (Edexcel 4CH1 · 1.1–1.7C)  
**Cast:** Rohan (`rohan`), Dr Patel (`dr_patel`), Cell (`cell`), Mole (`mole`, Chemistry lead), Joule (`joule`), Narrator (`narr`).  
**Kit:** `["sitcom", "sci11"]` — `sci11Director`, `sci11Room`, `sci11StageBg`, `sci11Cast`, `sci11Title`, `sci11Card`, `sci11Compare`, `sci11Steps`, `sci11Stamp`, `sci11QuizScene`, plus `kit.js` (`beaker`, `bunsen`, `particleBox`) & `lib.js` (`molH2O`, `thermometer`, `heatWaves`, `bubbles`, `arrow`, `chip`, `spark`, `labelLine`).

---

## 00 `cold`: No Covalent Bonds Were Harmed (no chapter card)
*Layout:* Lab S1 classroom -> confessional spotlights -> Episode 15 title card with all 5 cast puppets.
- `open`: `sci11Room` slow push-in + location pill (`Lab S1 · Singapore · Edexcel 4CH1 Chemistry`).
- `rohan1`: Rohan (smug) holds up his 3-error revision card (`1. Boiling snaps covalent O–H bonds`, `2. Liquid particles have big gaps & no fixed volume`, `3. NH₃ + HCl ring forms closer to NH₃`).
- `patel1`: Dr Patel (deadpan) & shocked Rohan; `0 / 3 RED-PEN ALERT` slams down with camera shake.
- `mole1` (**Showpiece**): Mole confessional + **Confiscated Kettle & Intact H₂O Panel** — steaming kettle ejecting intact `molH2O` molecules as dashed intermolecular bonds snap apart, stamped `COVALENT O–H BONDS INTACT!`.
- `mole2`: Mole card contrasting weak intermolecular forces vs strong covalent bonds inside H₂O.
- `joule1`: Joule confessional + gas-collision preview card (`Particles NEVER swell — they move faster!`).
- `cell1`: Cell confessional + diffusion & Brownian motion teaser (`Light NH₃ (17) sprints past heavy HCl (36.5)`).
- `title`: `sci11Title` ("Episode 15: No Covalent Bonds Were Harmed") with all 5 cast puppets lined along the bottom rail.

## 01 `states`: The three states & particle model
*Layout:* Lab S1 & dark spotlight stage with bespoke 3-box particle simulator and syringe demo.
- `kpt`: Dr Patel introduces **kinetic particle theory** card (arrangement, spacing, motion → bulk properties).
- `solid` / `liquid` / `gas` (**Showpiece**): **Animated 3-Box Solid / Liquid / Gas Particle Simulator** on stage — Box 1 (`SOLID`, cyan 4×4 vibrating lattice), Box 2 (`LIQUID`, emerald disordered particles **STILL TOUCHING** at the bottom sliding past each other with glowing `STILL TOUCHING · FIXED VOLUME` badge), Box 3 (`GAS`, amber widely spaced particles zooming rapidly with `LARGE EMPTY SPACES` callout). Active box highlights and dims the others per line!
- `tyre`: **Animated Air vs Water Syringe Demo** — left air syringe compresses smoothly as empty spaces shrink (`PARTICLES DO NOT SHRINK`), right water syringe hits a hard stop (`ALREADY TOUCHING — INCOMPRESSIBLE`).
- `density_q` / `density`: Rohan asks whether solid particles are heavier; Mole slams **`SAME MASS PER PARTICLE!`** over equal-volume 1 cm³ cubes (`solid > liquid >> gas` = spacing, not heavier particles!).

## 02 `heating`: Changes of state & heating curves
*Layout:* Spotlight stage showcasing state-change map, evaporation cooler, animated heating curve, cooling curve, and purity check.
- `changes`: **Changes-of-State Diagram** (Solid ↔ Liquid ↔ Gas arrows with melting, freezing, boiling, evaporation, condensation).
- `subdep`: Same diagram highlights direct outer arcs: **Sublimation** (`solid → gas`, purple iodine vapour / dry ice CO₂ + note: white mist = condensed water droplets) and **Deposition** (`gas → solid`, frost / shiny iodine crystals).
- `endoexo`: `sci11Compare` splitting **Endothermic** (absorb energy to break/weaken forces: melting, boiling, evaporation, sublimation) vs **Exothermic** (release energy as forces reform: freezing, condensation, deposition).
- `evap`: **Animated Evaporation Cooling Beaker** — fast golden surface particles escaping upward while slower particles stay behind and the side `thermometer` drops; boiling (bulk, fixed BP) vs evaporation (surface, any T < BP) banner.
- `curve` / `plateau` / `nocov` / `longer` (**Showpiece**): **Animated Pure-Substance Heating Curve** (`Temperature vs Time`) with live tracing cursor, side `thermometer` pausing flat on both plateaus (`0 °C Melting S+L` and longer `100 °C Boiling L+G`), latent heat of fusion vs vaporisation callouts, intact `molH2O` molecules separating on the boiling plateau, and slamming **`NO COVALENT BONDS BROKEN!`** stamp on `nocov`.
- `cooling`: **Mirror Cooling Curve** for liquid stearic acid freezing flat at `69 °C` — exothermic attraction formation balances heat lost to the room.
- `purity`: Split graph comparing **Pure** (sharp flat plateau at one temperature) vs **Impure / Mixture** (sloped, blurred transition at lower melting range).

## 03 `gases`: Gas pressure, temperature & volume
*Layout:* Spotlight stage with animated kinetic gas chamber, live pressure gauge, and syringe piston simulator.
- `wall`: **Animated Gas Collision Chamber** — fast random gas dots pinging container walls with yellow impact sparks (`Pressure = force per unit area from wall collisions, NOT gas weight`).
- `temp_p`: Chamber heated by animated `bunsen` flame (rigid locked walls, constant V): particles speed up, impact flashes multiply, and pressure gauge needle surges into red (`T ↑ at constant V → P ↑`).
- `noswell_q` / `noswell`: Rohan checks the heating/compression myth; Joule confessional slams **`PARTICLES DO NOT SWELL!`** over crossed-out ballooning dots (`Same particle size · Same particle count · Higher KE & speed`).
- `temp_v`: **Animated Free-Piston Syringe** warmed in hot water bath (constant P): faster particles push piston rightward (`Volume ↑`), with freezer note (`Cool → slower → shrinks`).
- `press_v`: **Animated Compression Syringe** (constant T): external force pushes plunger inward, packing identical-speed particles into half the space (`P ↑ → V ↓`, double V → half P, Boyle's law qualitatively).
- `summary`: Crisp 3-row **Gas Behaviour Summary Table** matching `chem-particles.ts` (`T ↑ constant V → P ↑`, `T ↑ constant P → V ↑`, `P ↑ constant T → V ↓`).

## 04 `diffusion`: Diffusion, NH₃ + HCl & Brownian motion
*Layout:* Spotlight stage featuring bromine/KMnO₄ demos, Graham/Mr speed explanation, animated glass diffusion tube, and microscope Brownian view.
- `def`: Definition card for **Diffusion** with animated particle cloud spreading down a high → low concentration gradient until uniform.
- `demos`: Split demonstration panel — left: stacked gas jars with brown **bromine gas** diffusing upward into air; right: beaker with purple **KMnO₄** crystals diffusing slowly through water (`Closer liquid particles → more collisions → slower`).
- `factors`: Mole's **Rate of Diffusion** card (`Higher T → faster KE`, `Lower Mr → faster average speed at same ½mv²` — NOT "smaller fits through gaps"!).
- `tube_setup` / `tube_mr` / `tube_traps` (**Showpiece**): **Animated NH₃ + HCl Glass Diffusion Tube** — emerald `NH₃` pad (`Mr = 14 + 3 = 17`) on left, rose `HCl` pad (`Mr = 1 + 35.5 = 36.5`) on right; fast green particles zig-zagging past air dots further along the 60 cm tube (~36 cm) than plodding rose HCl (~24 cm) to form a glowing **white `NH₄Cl(s)` ring CLOSER TO HCl**; balanced equation `NH₃(g) + HCl(g) → NH₄Cl(s)` + temperature/air-collision callouts on `tube_traps`.
- `brownian` / `brown_why`: **Microscope View of Brownian Motion** — circular eyepiece showing a large golden visible smoke/pollen speck jolting along a jagged zig-zag path as tiny fast invisible cyan air molecules bombard it unevenly from all sides.

## 05 `solutions`: Dissolving, saturation & solubility
*Layout:* Lab S1 & spotlight stage with vocabulary cards, digital mass balance, and 4-step 40 °C solubility practical.
- `vocab`: **Solutions Vocabulary Grid** (`Solute`, `Solvent`, `Solution`, `Soluble / Insoluble`, `Aqueous (aq)`).
- `mass`: **Conservation-of-Mass Digital Scale** — `10 g salt` + `100 g water` dissolves into clear solution reading **`110.0 g`** with particle-mixing zoom inset (`Physical reversible change — evaporate water to recover salt`).
- `sat`: **Saturated Solution Beaker** showing dissolved dots evenly spread + excess undissolved crystals resting at bottom (`Maximum solute at that T · Hotter usually dissolves more`).
- `prac1` / `prac2` (**Showpiece**): **Edexcel 4CH1 4-Step Solubility Practical at 40 °C** (`Saturated → Filter → Evaporate to Constant Mass → Scale to 100 g`) with animated water bath, filter funnel, evaporating basin over `bunsen`, and live formula banner `(mass of dry solid ÷ mass of water lost) × 100`.
- `calc`: **Worked Lab Calculation & Cooling Crystallisation Card** — `(10 g ÷ 25 g) × 100 = 40 g per 100 g water` + animated mini solubility curve showing cooling a saturated solution forces excess crystals out.

## 06 `recap`: Save yourself some marks (`short: "★"`)
*Layout:* Lab S1 banner -> 4 stacked memory-hook cards -> 6 rapid confessional examiner traps (`t1..t6`).
- `intro`: Banner (`SAVE YOURSELF SOME MARKS — 4 Chemistry hooks + 6 Edexcel 4CH1 traps`).
- `hooks`: 4 staggered tick cards (Flat Plateaus, Cooling Plateau, NH₃ vs HCl Race, Solubility at 40 °C).
- `t1`–`t6`: Confessional cards for Mole (covalent vs intermolecular), Dr Patel (liquid spacing & fixed volume), Joule (particles don't swell/shrink), Mole (white ring closer to HCl & lower Mr), Cell (Brownian invisible molecules & density = spacing), Rohan (flat plateaus & mass conserved in dissolving).

## 07 `quiz`: Quick-fire quiz (`short: "?"`)
*Layout:* `sci11QuizScene` sunburst game-show stage with 5 countdown questions (`pause: 4.0`) + stinger overlay panel.
- `intro`, `q1`/`a1` (boiling plateau & intermolecular forces), `q2`/`a2` (NH₃ + HCl equation, state symbols & ring position), `q3`/`a3` (rigid flask heated → pressure rises via faster harder collisions), `q4`/`a4` (evaporation cooling via fastest surface particles escaping), `q5`/`a5` (10 g + 100 g = 110 g & proving saturation), `outro` (open Practise).
- `sting1` / `sting2`: Outro hides automatically; **LAB S1 KETTLE LICENSE** panel pops in as Mole awards Rohan 5/5 and Rohan catches himself before saying "snap covalent bonds"!
