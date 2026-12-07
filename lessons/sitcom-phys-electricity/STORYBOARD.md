# Storyboard — Lab Notes Live, Ep 34: "Current Is Never Used Up!" (`phys-electricity`)

**Show:** *Lab Notes Live* (Year 11 IGCSE Science · Edexcel 4PH1 · 2.1–2.28P)  
**Set:** Lab S1, Singapore (`sci11Room`, `sci11StageBg`, `sci11Conf`, `sci11Title`)  
**Cast:** Rohan (`rohan`, `am_puck`), Dr Patel (`dr_patel`, `bf_emma`), Cell (`cell`, `af_bella`), Mole (`mole`, `bm_george`), Joule (`joule`, `af_sky` — star!), Narrator (`narr`, `af_heart`).  
**Kit:** `["sitcom", "sci11"]` + `kit.js` circuit symbols (`cellSym`, `bulbSym`, `resistorSym`, `meterSym`, `wire`, `sineWave`, `bolt`).

---

## 00_cold: Current Is Never Used Up! (`card: False`)
Lab S1 mock-review cold open introducing five classic electricity blunders, a sparking toaster prop, and Joule's Formula Hub preview.
- `open`: Lab S1 establishing shot with pill `Lab S1 · Singapore · Edexcel 4PH1 · JOULE ELECTRICITY SPECIAL`.
- `rohan1`: Rohan confidently displays his mock sheet listing 5 misconceptions (protons rubbing off a rod, current getting used up by bulbs, filament lamp curving due to AC, parallel branches raising total resistance, 5 A fuse for a 1,200 W kettle).
- `patel1`: Dr Patel slams red stamp `0 / 5  CURRENT NEVER USED UP!` + animated sparking frayed toaster warning (`UNPLUG THAT!`).
- `joule1`: Confessional spotlight on Joule with bespoke **Electricity Formula Hub Preview** (`Q = It`, `E = QV`, `V = IR`, `P = IV`) glowing around his golden shield.
- `mole1`: Mole confessional card locking metal structure (`delocalised e⁻ flow`, `protons locked in nuclei`).
- `cell1`: Cell confessional card bridging electrical safety & nerve currents (`30 mA can stop a heart — enter the RCD!`).
- `title`: Full-stage `LAB NOTES LIVE — Episode 34: Current Is Never Used Up!` title card with all 5 cast members at the bottom.

## 01_charge: Charge, current & voltage
Electron flow vs conventional current, meter placement, voltage as `J/C`, worked charge/voltage calculation, and static electricity (friction, fields, induction, spray painting & earthing).
- `curr`: **SHOWPIECE Metal Wire Cutaway** — animated negative electrons (`e⁻`) drifting left-to-right (`−` to `+`) while conventional current arrows point `+` to `−`, alongside `I = Q ÷ t` (`1 A = 1 C/s`).
- `neverused`: Animated single-loop circuit (`cellSym`, `bulbSym`, two `meterSym('A')` reading identical `2.0 A` before & after the bulb, plus `meterSym('V')` in parallel) with slam stamp `CURRENT IS NEVER USED UP!`.
- `volt`: Delivery-van / Volt-Backpack visual for **`1 V = 1 J/C`** and **`E = Q × V`**, plus two-column compare of **e.m.f.** (source input) vs **p.d.** (component output).
- `calc`: Step-by-step worked example (`2 A` for `5 min = 300 s` → `Q = 600 C`; `3,600 J ÷ 600 C = 6 V`; plus `40 C × 9 V = 360 J`).
- `static`: Animated **Polythene Rod + Woollen Cloth** friction transfer — negative electrons jump cloth → rod while red nuclear protons stay locked (`ONLY ELECTRONS MOVE!`), plus like repel / unlike attract badges.
- `fields`: Two-panel graphic: **Uniform Electric Field** between `+` and `−` parallel plates (arrows `+` → `−`) + **Electrostatic Induction** pulling neutral paper scraps towards a charged rod.
- `uses`: Split panel: **Electrostatic Spray Painting** (repelling `+` droplets misting evenly onto a `−` metal bike frame, wrapping around corners) vs **Refuelling Tanker Spark Danger & Earthing Wire** to ground.

## 02_ivgraphs: Ohm's law, I–V graphs & sensors
Ohm's law, wire resistance factors, the 3 I–V characteristic graphs, microscopic tungsten lattice heating, LDR/thermistor falling resistance curves, and worked potential divider.
- `ohm`: `R = V ÷ I` / `V = I × R` card + animated wire length (`L ↑ → R ↑`) and cross-sectional area (`CSA ↑ → R ↓`) graphic.
- `resistor`: **SHOWPIECE 3-Panel I–V Characteristic Lab** builds Panel 1: **Fixed Ohmic Resistor** (straight line through origin, constant gradient `1/R`, constant `T`).
- `lamp`: Panel 2 activates: **Filament Lamp** symmetric flattening S-curve + animated **Tungsten Metal-Ion Lattice** vibrating more vigorously as temperature glows hotter so drifting electrons collide more often (`R INCREASES!`).
- `diode`: Panel 3 activates: **Silicon Diode** asymmetric curve (zero current in reverse bias, steep rise past `0.6–0.7 V` forward threshold) + one-way arrow symbol.
- `ldr`: **LDR & Thermistor Inverse Curve Lab** opens with **LDR** (`Bright light → LOW R`, `Dark → HIGH R`; animated sun beam dropping `R` needle; street lights).
- `therm`: **NTC Thermistor** curve overlays (`Hot → LOW R`, `Cold → HIGH R` — badge `OPPOSITE TO FILAMENT LAMP!`; thermostats & fire alarms).
- `divider`: **Animated Potential Divider Circuit** (`6 V` supply, thermistor in series with `1,000 Ω` fixed resistor): toggles from Cold (`2,000 Ω → V_out = 2 V`) to Warm (`500 Ω → V_out = 4 V`) spinning a cooling fan!

## 03_circuits: Series vs parallel circuits
Full visual showdown of series vs parallel rules, worked resistor problems, FairPrice checkout-lane intuition, and domestic parallel wiring.
- `ser_rule`: **SHOWPIECE Series vs Parallel Animated Electron-Flow Board** — Left panel activates Series loop (`cellSym`, two `resistorSym`, `meterSym('A')` in series reading identical `2.0 A`, `meterSym('V')` in parallel) with rules `I same`, `V splits`, `R_T = R₁ + R₂`.
- `ser_calc`: Animated worked example on the Series loop (`6 Ω + 4 Ω = 10 Ω`, `20 V`, `I = 2 A`, `V₁ = 12 V`, `V₂ = 8 V`, check `12 + 8 = 20 V`!).
- `par_rule`: Right panel activates Parallel twin-branch circuit (`12 V` across both branches, animated `wire` current dots splitting at junction) with rules `V same`, `I splits`.
- `par_drop`: **FairPrice Checkout Lane Analogy** + `1/R_T = 1/R₁ + 1/R₂` card stamping `ADDING A PARALLEL BRANCH DECREASES TOTAL R!`.
- `par_calc`: Animated worked example on Parallel board (`6 Ω` branch `2 A`, `3 Ω` branch `4 A`, total `6 A`; check `R_T = (6×3)÷(6+3) = 2 Ω < 3 Ω`, `12 ÷ 2 = 6 A`!).
- `vans`: **Delivery-Van Analogy & Home Wiring** — two lamps in parallel across `230 V` mains with independent switches; top bulb blows (red X) while bottom bulb stays brightly lit!
- `meters`: Final side-by-side **Series vs Parallel + Meter Placement Summary** locking **Ammeter in SERIES**, **Voltmeter in PARALLEL**, and **`CURRENT IS NEVER USED UP!`**.

## 04_power: Electrical power, energy & bills
Unified Electricity Formula Hub, all three power equations, joules vs kilowatt-hours, and electricity bill calculations.
- `pform`: **SHOWPIECE Electricity Formula Hub** — glowing centre connecting `Q = It`, `E = QV`, `V = IR`, and `P = IV`, branching to `P = I²R` and `P = V² ÷ R`.
- `pcalc`: Dual worked power cards: `4 Ω` at `3 A` → `P = 3² × 4 = 36 W`, and `12 V` across `8 Ω` → `P = 12² ÷ 8 = 18 W`.
- `eform`: Animated derivation bridge `E = Q × V` + `Q = I × t` → **`E = I × V × t = P × t`** (in joules, `t` in seconds).
- `ecalc`: Worked joules example: `60 W` lamp for `1 hour` (`3,600 s`) → `E = 60 × 3,600 = 216,000 J` with SI seconds reminder.
- `kwh`: Digital **Home Electricity Meter** showing `1 kWh = 1,000 W × 3,600 s = 3,600,000 J = 3.6 MJ` and `Cost = Power (kW) × Time (h) × Price`.
- `bill`: Step-by-step bill card: `500 W` (`0.5 kW`) × `2 h` = `1 kWh` × `$0.30` = **`$0.30`**, plus `2 kW` kettle for `5 min` (`5/60 h`) = `1/6 kWh` × `$0.28` ≈ **`5 cents`**.

## 05_safety: Mains electricity, plugs & safety
AC vs DC oscilloscope, UK 3-pin plug cutaway, live-wire fuse selection, animated earth-fault surge chain, double insulation, circuit breakers & RCDs.
- `acdc`: Dual-trace **Oscilloscope** comparing steady flat blue **d.c.** (cells/batteries) with animated amber **a.c.** sine wave (`230 V`, `50 Hz` mains reversing direction).
- `plug`: **SHOWPIECE UK 3-Pin Plug Safety Cutaway** — brown **Live** (`230 V`, bottom right + **Fuse**), blue **Neutral** (`~0 V`, bottom left), green/yellow striped **Earth** (top pin), and cable grip.
- `livefuse`: Comparison showing why **Fuse & Switch MUST go in the LIVE wire** (isolates `230 V` completely; neutral-wire fuse still leaves casing at lethal `230 V`!).
- `fuserate`: Interactive **Fuse Selector** for `1,200 W` kettle at `230 V`: `I = 1,200 ÷ 230 ≈ 5.2 A` → `3 A` (X), `5 A` (X — blows normally!), **`13 A` (✓ just above!)**.
- `earthchain`: **SHOWPIECE Animated Earth-Wire Fault Surge** — frayed brown live touches metal toaster casing → huge current streaks down green/yellow earth wire → live fuse glows bright red & snaps open → `SAFE!`.
- `doubleins`: **Double Insulation (Class II)** plastic hair dryer cutaway + concentric double-square symbol (`2 insulating layers → NO earth wire needed!`).
- `breakers`: Side-by-side **Circuit Breaker** (electromagnetic trip, resettable) vs **RCD** (detects `30 mA` live–neutral imbalance, cuts off in milliseconds — saves lives!).

## 06_recap: Save yourself some marks (`short: "★"`)
Four high-yield memory hooks + six confessional Edexcel 4PH1 traps.
- `intro`: Banner card in Lab S1.
- `hooks`: Four stacked emerald/gold/sky/violet hook cards covering formulas, thermistor/lamp contrast, earth-fuse chain, and static electrons.
- `t1`..`t6`: Six rapid confessional trap cards (`✗` misconception vs `✓` mark-scheme wording) across protons, current/meters, filament lamp AC myth, parallel resistance, fuse choice/live wire, and minutes/kW unit traps.

## 07_quiz: Quick-fire quiz (`short: "?"`)
Standard `sci11QuizScene` with 5 IGCSE questions (`pause: 4.0`), Practise outro (hidden cleanly before `sting1`), and 2-line sitcom callback stinger showcasing Joule's Golden Electricity Shield + Rohan's safely wired 13 A UK-plug toaster & static-charged polythene rod gag.
