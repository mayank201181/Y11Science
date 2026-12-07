# Storyboard — Lab Notes Live, Episode 33: "No Sound in Space!" (`phys-sound-em`)

**Topic:** Edexcel 4PH1 Physics — Sound & the Electromagnetic Spectrum (`lib/topics/phys-sound-em.ts` & `lib/memoryPitfalls.ts`)  
**Cast:** Rohan (`am_puck`), Dr Patel (`bf_emma`), Cell (`af_bella`), Mole (`bm_george`), Joule (`af_sky` — star), Narrator (`af_heart`)  
**Kit:** `["sitcom", "sci11"]` · 8 scenes (`00_cold` through `07_quiz`) · Target ~11–12.5 min

---

## `cold`: No Sound in Space! (`00_cold.js`, `card: False`)
Set in Lab S1 (`sci11Room`), cutting to mockumentary confessionals and Episode 33 `sci11Title`.
- `open`: Wide Lab S1 pan with location pill `Lab S1 · Singapore · Edexcel 4PH1 Physics`.
- `rohan1`: Smug Rohan presents his 4-mistake mock card ("Space supernovae boom & gamma beats radio", "Cliff echo 85 ÷ 0.50 = 170 m/s", "Taller CRO = higher pitch", "Microwave ovens are radioactive!").
- `patel1`: Deadpan Dr Patel + shocked Rohan; camera shake + `0 / 4 WAVE ALERT` stamp + `ALL EM WAVES = 3.0 × 10⁸ m/s IN VACUUM!` warning chip.
- `joule1`: **Showpiece:** Joule's bespoke animated **Bell-Jar & EM Shield Console** — live mini vacuum jar fading sound rings beside an animated transverse EM wave + 4 core equation pills (`v = f λ`, `v = 2d / t`, `f = 1 / T`, `c = 3 × 10⁸ m/s`).
- `mole1`: Mole confessional with Particle vs Field comparison card (sound needs vibrating particles; EM waves are self-sustaining electric & magnetic fields).
- `cell1`: Cell confessional with Biology Link card (non-ionising ultrasound foetal scans vs ionising UV/X-ray/gamma DNA damage).
- `title`: Episode 33 `sci11Title` card ("Episode 33: No Sound in Space!") with full cast line-up along the bottom.

## `sound`: Longitudinal sound, medium & echoes (`01_sound.js`)
Set on `sci11StageBg` and `sci11Room` with bespoke physics apparatus.
- `longi`: **Animated Speaker Cone + Longitudinal Particle Chain** — cone pumps back and forth, driving animated compressions (C, high pressure, emerald) and rarefactions (R, low pressure, rose), with a gold highlight dot proving one particle oscillates about rest rather than travelling with the wave; wavelength λ bracket from C to C.
- `belljar`: **Showpiece — Animated Bell-Jar Vacuum Pump** — ringing electric bell inside glass bell-jar connected to vacuum pump; animated pressure dial drops to `0 kPa`, air particles vanish, sound rings fade to `0 dB SILENT!`, while a yellow light ray passes straight through!
- `speeds`: Speed-of-sound comparison bar visual (Air `330–340 m/s` vs Seawater `1,500 m/s` vs Steel `5,100 m/s`) + wave equation worked check (`λ = 340 ÷ 170 = 2.0 m`).
- `reflect`: Sound reflection & concert hall acoustics card (angle of incidence = angle of reflection; minimum echo distance `17 m`; reverberation vs soft-furnishing absorption).
- `echo`: **Showpiece — Animated Cliff Echo `2d` Round-Trip Radar** — student clapping at `d = 85 m` from cliff; outbound blue pulse (`85 m`) + return emerald echo (`85 m`) = `170 m`, computing `v = 170 ÷ 0.50 = 340 m/s` while crossing out Rohan's `170 m/s` trap!
- `thunder`: One-way vs Round-trip comparison card (`sci11Compare`): Lightning & thunder (one-way, no ÷ 2: `340 × 3 = 1,020 m ≈ 1 km`) vs Echoes/Sonar (there & back, ALWAYS ×2 / ÷2!).
- `twomic`: **Animated Two-Microphone Speed of Sound Lab Bench** (from `memoryPitfalls.ts`): metal blocks clapped at Mic 1 triggering a live electronic millisecond timer stopping at Mic 2 (`d = 2.00 m`) → zero human reaction-time error!

## `cro`: Oscilloscope traces, pitch & loudness (`02_cro.js`)
Set on `sci11StageBg` and `sci11Room` with a glowing phosphor-green CRO instrument.
- `pitchloud`: Frequency→Pitch vs Amplitude→Loudness side-by-side card (`sci11Compare`), emphasising independence of pitch & loudness and Hz/kHz units.
- `crointro`: **Bespoke Oscilloscope (CRO) Console Intro** showing microphone → voltage signal → transverse-looking graph (warning badge: sound is STILL longitudinal!), highlighting **time-base** (horizontal ms/div) and **y-gain** (vertical V/div) dials.
- `traces`: **Showpiece — Live 4-Mode Oscilloscope Screen** cycling/comparing Low-Quiet, Low-Loud, High-Quiet, High-Loud traces on identical grid settings with glowing amplitude height arrows (centre-to-peak) and cycle-width pitch brackets.
- `indep`: Two-trace challenge visual (Trace A narrow/short vs Trace B wide/tall: Trace A = higher pitch, Trace B = louder!).
- `calc1`: **Showpiece — Interactive Time-Base Grid (`2 ms/div`)**: 1 complete wave highlighted across 4 horizontal squares → `T = 4 × 2 = 8 ms` → bold red alert `CONVERT ms → s (÷ 1,000) = 0.008 s!`.
- `calc2`: Step-by-step frequency calculation (`sci11Steps`): `f = 1 ÷ T = 1 ÷ 0.008 = 125 Hz`, plus crossing out the `1 ÷ 8 = 0.125 Hz` trap!

## `ultrasound`: Hearing range, ultrasound & Doppler (`03_ultrasound.js`)
Set on `sci11StageBg` and `sci11Room` with marine sonar and Doppler animations.
- `range`: **Animated Human Audible Spectrum Bar** (`< 20 Hz` Infrasound: earthquakes/elephants | `20 Hz – 20,000 Hz (20 kHz)` Human Hearing | `> 20 kHz` Ultrasound: bats/dolphins/scanners + piezoelectric crystal note).
- `prenatal`: **Pre-natal Ultrasound Scanner Visual**: probe emitting pulses reflecting partly at tissue density boundaries to build depth images; green shield `NON-IONISING = SAFE FOR FOETUS` + shorter wavelength = sharper resolution.
- `sonar`: **Showpiece — Animated Ship Sonar Depth Finder**: ship hull on dark ocean sending animated cyan pulse down to seabed and emerald echo back up; worked steps `v = 1,500 m/s, t = 0.40 s → total = 600 m → depth = 600 ÷ 2 = 300 m`!
- `clean`: Industrial ultrasonic cleaning (cavitation bubbles forming and collapsing to dislodge dirt) + quick medical kidney-stone echo check (`(1,540 × 80 × 10⁻⁶) ÷ 2 = 0.0616 m ≈ 6.2 cm`).
- `doppler`: **Showpiece — Animated Moving Ambulance Doppler Wavefronts**: ambulance driving right with flashing siren and expanding eccentric circular wavefronts; bunched ahead, stretched behind.
- `doprule`: Highlighting **Approaching** (bunched wavefronts → shorter `λ` → higher `f`, higher pitch / blue-shift) vs **Receding** (stretched wavefronts → longer `λ` → lower `f`, lower pitch / red-shift).
- `doptrap`: Confessional trap lock: **WAVE SPEED `v` IN AIR STAYS CONSTANT (~340 m/s)!** — air molecules have no memory of ambulance speed; `f = v ÷ λ`.

## `emorder`: The 7-band EM spectrum & c = f λ (`04_emorder.js`)
Set on `sci11StageBg`, `sci11Room`, and confessionals.
- `props`: **Transverse Oscillating E & B Field Graphic**: perpendicular electric & magnetic wave planes moving through empty space (zero medium needed!), slamming the **`ALL 3.0 × 10⁸ m/s IN VACUUM!`** stamp!
- `supernova`: Supernova race visual debunking Rohan: Gamma ray pulse and Radio wave pulse racing side-by-side from a distant star to Earth in exact dead-heat tie at `c = 3.0 × 10⁸ m/s`!
- `ribbon`: **Showpiece — Full 7-Band EM Spectrum Rainbow Ribbon (`R-M-I-V-U-X-G`)**: continuous live wave compressing from long Radio wavelengths on left to ultra-tight Gamma waves on right, 7 coloured bands, mnemonic **"Raging Martians Invaded Venus Using X-ray Guns"**.
- `trends`: Opposite trend arrows overlaid on the 7-band ribbon (`← Longer λ` vs `Higher f & Higher Energy →`) + zoomed **Visible Light ROYGBIV** inset (`Red` longest λ / lowest f → `Violet` shortest λ / highest f).
- `xraycalc`: Worked `c = f × λ` calculation (`sci11Steps`): X-rays at `f = 3.0 × 10¹⁸ Hz` → `λ = (3.0 × 10⁸) ÷ (3.0 × 10¹⁸) = 1.0 × 10⁻¹⁰ m` (power subtraction `8 − 18 = −10` highlighted!).
- `satcalc`: Worked satellite microwave relay check (`sci11Steps`): `72,000 km = 7.2 × 10⁷ m` → `t = (7.2 × 10⁷) ÷ (3.0 × 10⁸) = 0.24 s`.

## `emuses`: EM uses, hazards & ionising shield (`05_emuses.js`)
Set on `sci11StageBg` and `sci11Room` with bespoke safety-shield artwork.
- `radiomicro`: Radio (broadcasting, Wi-Fi, MRI — no normal hazard) & Microwaves (ovens, satellites, mobiles — **internal heating of body tissue**). Animated water molecules jiggling + bold **`NON-IONISING · NOT RADIOACTIVE!`** stamp debunking Rohan's kitchen myth!
- `irvis`: Infrared (TV remotes line-of-sight, thermal imaging, optical fibres, grills — hazard: **skin burns**) & Visible light (vision, photography, optical fibres — hazard: **retina damage** from very bright light).
- `iondef`: **Showpiece — Animated Ionising Radiation DNA & Energy Punch Visual**: energy meter jumping across UV → X-rays → Gamma; photon ray knocking an electron off an atom near a glowing DNA double-helix (`IONISING = DAMAGES DNA → MUTATIONS & CANCER!`).
- `uv`: **Ultraviolet (UV)** panel inside the Safety Shield: uses (sterilisation, fluorescence, detecting forged banknotes, sun lamps), hazards (sunburn, skin cancer, eye damage / cataracts / snow blindness), precautions (sunscreen & UV-absorbing glasses).
- `xgamma`: **X-rays & Gamma Rays Shield Console**: X-rays (medical bone imaging, airport security) & Gamma (radiotherapy killing cancer cells, sterilising medical equipment, tracing tumours; high doses lethal); animated Lead Apron, Shield Screen & Film-Badge Dosimeter icons!
- `matrix`: Clean 7-Band Uses vs Hazards summary table card for exam revision lock-in.

## `recap`: Save yourself some marks (`06_recap.js`)
Set in `sci11Room` then rapid confessionals.
- `intro`: Dr Patel introduces 4 memory hooks + 6 Edexcel 4PH1 examiner traps.
- `hooks`: Four stacked tick cards popping in progressively (Longitudinal & Echoes; CRO & Ultrasound; Doppler & EM Order; EM Hazards).
- `t1`..`t6`: Six rapid confessional trap cards (`✗` wrong misconception vs `✓` exact mark-scheme rule) covering vacuum/particle drift, echo `2d` vs lightning one-way, CRO swap & `ms → s`, Doppler constant `v`, EM identical vacuum speed & IR/UV order, and non-ionising microwaves/IR vs ionising UV/X/gamma.

## `quiz`: Quick-fire quiz (`07_quiz.js`)
Uses `sci11QuizScene(S, { accent: SCI11.gold, extra })`.
- `intro`, `q1`/`a1`..`q5`/`a5` (each `q` has `pause: 4.0`), `outro` (hidden cleanly before `sting1`), and stinger callback panel (`BELL-JAR UNSEALED · 5 / 5 ACOUSTIC & EM PASS`).
