# Episode 28 Storyboard — Flat Line Doesn't Mean Stopped! (`phys-motion`)

**Show:** *Lab Notes Live* (Claude-inspired Sitcom · Year 11 IGCSE Science · Edexcel 4PH1 Physics)  
**Topic:** Motion (`lib/topics/phys-motion.ts` & `lib/memoryPitfalls.ts`)  
**Cast:** Rohan (`rohan`), Dr Patel (`dr_patel`), Joule (`joule` — Physics star!), Cell (`cell`), Mole (`mole`), Narrator (`narr`)  
**Structure:** 8 scenes (`cold`, `vectors`, `graphs`, `suvat`, `practical`, `terminal`, `recap`, `quiz`)  
**Stage:** 1200 × 750 SVG; keep top-left (`x < 560, y < 100`) clear for the chapter tag.

---

## 0. `cold`: Flat Line Doesn't Mean Stopped! (Cold open, `card: False`)
Layout: Lab S1 classroom establishing shot → confessional cuts for Joule, Cell, and Mole → Episode 28 full-cast title card.
- `open`: Lab S1 room wide pan; location pill `Lab S1 · Singapore · Edexcel 4PH1 Physics`.
- `rohan1`: Rohan smug on left; `ROHAN'S MOTION MOCK` card displays his 4 wrong claims (400 m lap velocity 8 m/s, flat v–t line at 15 m/s = stopped, triangle area = base × height, parachute makes skydiver fly upwards).
- `patel1`: Dr Patel deadpan on left, Rohan shocked on right; camera shake + red slam stamp `0 / 4  PHYSICS VIOLATION`.
- `joule1`: **Showpiece** — Joule confessional; bespoke animated **Physics Motion Alert Console** showing `v–t ≠ d–t` live badge, locked hairdryer-skydiver silhouette, and SI unit strip (`m · s · m/s · m/s²`).
- `cell1`: Cell confessional; card linking Biology human **reaction time (~0.2 s)** to why stopwatches lose accuracy on short drops.
- `mole1`: Mole confessional; card highlighting air-particle **drag** collisions and exact SI working.
- `title`: Full `LAB NOTES LIVE` Episode 28 title card (`Episode 28: Flat Line Doesn't Mean Stopped!`) with all 5 cast puppets lined up along the stage floor.

## 1. `vectors`: Scalars, vectors & acceleration
Layout: Stage/Room speaker on left (`x ≈ 205–245`), bespoke physics diagrams and step cards on right (`x ≈ 780`).
- `sv`: `sci11Compare` contrasting **SCALAR (magnitude only)** (distance, speed, mass, time, energy) vs **VECTOR (magnitude + direction)** (displacement, velocity, acceleration, force, momentum).
- `dd`: **Showpiece 1** — Bespoke animated **Distance vs Displacement Track**: curved cyan path vs straight emerald displacement arrow with moving runner dot.
- `lap`: Animated 400 m circular track lap (`50 s`) showing `Average speed = 400 ÷ 50 = 8.0 m/s` vs `Average velocity = 0 ÷ 50 = 0 m/s` (zero displacement!), plus Pythagoras right-angle card (`300 m N + 400 m E → dist 700 m, disp 500 m`).
- `circle`: **Showpiece 2** — Animated **Circular-Motion Vector Spinner**: orb orbiting at constant `5 m/s` while tangent velocity arrow continuously rotates, stamping `DIRECTION CHANGES → VELOCITY CHANGES!`.
- `accel`: Formula card for **Acceleration**: `a = Δv ÷ t = (v − u) ÷ t`, unit `m/s²`, and **deceleration** = negative acceleration.
- `ex1`: `sci11Steps` Worked Example 1 (Car from rest to `20 m/s` in `8 s` → `a = 2.5 m/s²`) and Worked Example 2 (Train slows `30 m/s` to `10 m/s` in `5 s` → `a = −4.0 m/s²`, deceleration `4 m/s²`).
- `apex`: Animated vertical ball toss pausing at the apex: `v = 0 m/s` chip at top while pulsing red downward gravity arrow stamps `a = 10 m/s² STILL ACTS!`.

## 2. `graphs`: Distance–time & velocity–time graphs
Layout: Twin side-by-side graphs and animated area slicers dominating right panel (`x ≈ 780`).
- `dt`: **Showpiece 1 (part 1)** — Bespoke **Distance–Time (`d–t`) Graph** animating through stationary (flat), constant speed (straight slope, gradient = speed), accelerating (steepening curve), decelerating (shallowing curve), plus dashed tangent line for instantaneous speed.
- `vt`: **Showpiece 1 (part 2)** — **Side-by-Side Twin Graphs (`d–t` vs `v–t`)** contrasting a flat line at `15 m/s` (`54 km/h`!) with slam stamp **`FLAT ON v–t = CONSTANT SPEED, NOT STOPPED!`**.
- `vtgrad`: `v–t` gradient rules card (positive gradient = acceleration, negative gradient = deceleration, flat above axis = constant speed, `v = 0` on axis = stopped) + `Area = distance (m/s × s = m)`.
- `area1`: **Showpiece 2** — Animated **Velocity–Time Area Slicer** (`0–6 s` rising `0 → 24 m/s`, `6–10 s` flat at `24 m/s`): cyan triangle shades in (`½ × 6 × 24 = 72 m`, red `✗ 144 m` warning!) and emerald rectangle shades in (`4 × 24 = 96 m`, bracket marking `10 − 6 = 4 s`!), totalling **`168 m`**.
- `trap`: Bespoke **Trapezium Area Slicer** (`24 m/s` decelerating uniformly to `8 m/s` over `4 s`): violet trapezium highlights `s = ½ × (24 + 8) × 4 = 16 × 4 = 64 m`.

## 3. `suvat`: Equations of motion (SUVAT)
Layout: Variable rack, equation selector, animated braking dashboard, and stopping-distance split bar.
- `intro`: Bespoke **SUVAT Symbol Rack** (`s, u, v, a, t` with SI units) + red badge `CONSTANT ACCELERATION ONLY!` + keyword chips (`from rest → u = 0`, `to rest → v = 0`).
- `pick`: `sci11Steps` **Equation Picker**: missing `s` → `v = u + at`; missing `a` → `s = ½(u + v)t`; missing `t` → `v² = u² + 2as` (Edexcel word form); missing `v` → `s = ut + ½at²`.
- `ex1`: `sci11Steps` Worked Example 1 (`u = 8 m/s`, `v = 20 m/s`, `s = 56 m` → `400 = 64 + 112a` → `a = 3.0 m/s²`).
- `brake`: **Showpiece** — Animated **`v² = u² + 2as` Braking Dashboard**: animated speedometer dropping `30 → 0 m/s`, car braking along a `90 m` track, live working `0 = 30² + 2(−5)s → s = 90 m`!
- `train`: `sci11Steps` Worked Example 3 (`u = 0`, `a = 0.5 m/s²`, `t = 40 s` → `s = ½ × 0.5 × 1600 = 400 m`).
- `stop`: Bespoke **Stopping Distance Split Bar** (`Thinking + Braking`): tiredness/brain → Thinking only (`∝ v`); icy roads / worn tyres / mass → Braking only (`∝ v²`); higher speed → BOTH!

## 4. `practical`: Measuring speed, acceleration & g
Layout: Lab practical animations — light-gate ramp, ticker-tape strips, and electromagnet trapdoor `g` rig.
- `react`: `sci11Compare` contrasting **Hand Stopwatch** (~`0.2 s` human reaction-time error) vs **Electronic Timing** (light gates / trapdoor + repeat & average).
- `gates`: **Showpiece 1** — Animated **Light-Gate Trolley Ramp**: trolley with interrupt card width `L` rolls down slope breaking red Gate 1 beam (`u = L ÷ t₁`) and Gate 2 beam (`v = L ÷ t₂`), displaying `a = (v − u) ÷ T`.
- `ticker`: **Showpiece 2** — Animated **Ticker-Tape Timer (`50 dots/s = 0.02 s` gap)**: three strips showing equal spacing (constant speed), widening dots (accelerating), and closing dots (decelerating) + `5 spaces = 0.1 s` strip note.
- `grig`: **Showpiece 3** — Animated **Free-Fall `g` Drop Rig + `h vs t²` Graph**: electromagnet releases steel ball through height `h` onto trapdoor (`g = 2h ÷ t²`), paired with linear `h` vs `t²` graph (`gradient = ½g`, `g = 2 × gradient ≈ 10 m/s²`).
- `drop`: `sci11Steps` Free-Fall Check (`u = 0`, `g = 10 m/s²`, `t = 3.0 s` → `v = 30 m/s`, `h = ½ × 10 × 9 = 45 m`, verifying `g = 2 × 45 ÷ 9 = 10 m/s²`).

## 5. `terminal`: Free fall & terminal velocity
Layout: Vacuum tube demo + animated skydiver force-arrow diagram synced with a live double-plateau `v–t` curve.
- `vac`: **Showpiece 1** — Bespoke **Air vs Vacuum Drop Tube**: left tube (air) shows coin landing before fluttering feather; right tube (vacuum) shows both falling side-by-side at `g = 10 m/s²` regardless of mass.
- `forces`: **Showpiece 2 (stages 1–2)** — Animated **Skydiver Force-Arrow + `v–t` Curve Panel**: constant red downward Weight (`W = mg`) vs growing emerald upward Drag (`F_d`); curve starts steep then bends shallower as resultant force & acceleration decrease.
- `term1`: **Showpiece 2 (stage 3)** — Arrows lock EQUAL (`Drag = Weight`, `F_net = 0 N`, `a = 0 m/s²`), curve flattens at first **Terminal Velocity** plateau; note `STOPS ACCELERATING — NOT STOPPED!`.
- `chute`: **Showpiece 2 (stage 4)** — Canopy pops open! Upward Drag arrow shoots way larger than Weight; curve plunges downward; red slam stamp **`PARACHUTE = SLOWS DOWN, NEVER GOES UP!`**.
- `term2`: **Showpiece 2 (stage 5)** — As speed falls, Drag shrinks until `Drag = Weight` again at the lower safe **Terminal Velocity** plateau.
- `heavy`: Card explaining why a **heavier skydiver** (same shape) reaches a **higher terminal velocity** (greater weight needs larger balancing drag, achieved only at higher speed).

## 6. `recap`: Save yourself some marks (`short: "★"`)
Layout: Banner → 4 staggered memory-hook cards → 6 confessional Examiner Trap cards (`TRAP 1`..`TRAP 6`).
- `intro`: `SAVE YOURSELF SOME MARKS` banner card.
- `hooks`: 4 memory hooks pop in sequentially (`d–t vs v–t`, `SUVAT Pick`, `Light Gates & g`, `Skydiver Chain`).
- `t1`..`t6`: Confessional cuts cycling Joule, Dr Patel, Rohan, Mole, and Cell through the 6 highest-yield Edexcel 4PH1 Motion traps.

## 7. `quiz`: Quick-fire quiz (`short: "?"`)
Layout: Standard `sci11QuizScene` with 5 rapid questions (`q1`–`q5`, `pause: 4.0` countdown ring) → `outro` card (hidden before `sting1`) → bespoke **PHYSICS BADGE UNLOCKED** stinger card.
- `intro`, `q1`/`a1` (400 m lap speed vs velocity), `q2`/`a2` (v–t area `72 + 96 = 168 m`), `q3`/`a3` (braking `v² = u² + 2as` → `90 m`), `q4`/`a4` (light gates + `0.2 s` reaction time), `q5`/`a5` (parachute upward resultant force = deceleration), `outro` (open Practise), `sting1`–`sting2` (Joule returns the hairdryer skydiver; Rohan catches himself before saying "fly upwards"!).
