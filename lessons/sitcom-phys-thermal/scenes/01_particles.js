/* Scene 1: Kinetic particle model, Brownian motion, thermal expansion (bimetallic strip),
   density (ρ = m/V & Eureka displacement can), solid pressure (P = F/A sharp knife), and
   bespoke animated Fluid Depth p = ρgh Tank + 15 m seawater diver calculation. */
scene('particles', S => {
  const { at, end, mid } = S;
  const d = sci11Director(S);

  d.add('room', sci11Room(d.bg));
  d.add('stage', sci11StageBg(d.bg));
  d.who('rohan'); d.who('dr_patel'); d.who('mole'); d.who('joule');

  // 1. Animated 3-state Kinetic Particle Model Panel
  const gStates = G(d.fg);
  E('rect', { x: -360, y: -225, width: 720, height: 450, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.violet, 'stroke-width': 4 }, gStates);
  T(gStates, 0, -180, 'KINETIC PARTICLE MODEL — THREE STATES', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const pbS = particleBox(gStates, 180, 170, { n: 20, r: 9, color: '#38BDF8', dark: '#0369A1', state: 'solid', seed: 11 });
  tr(pbS, -320, -125);
  const pbL = particleBox(gStates, 180, 170, { n: 20, r: 9, color: '#34D399', dark: '#047857', state: 'liquid', seed: 22 });
  tr(pbL, -90, -125);
  const pbG = particleBox(gStates, 180, 170, { n: 9, r: 8, color: '#A78BFA', dark: '#6D28D9', state: 'gas', seed: 33 });
  tr(pbG, 140, -125);
  T(gStates, -230, -142, 'SOLID', { size: 22, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(gStates, 0, -142, 'LIQUID', { size: 22, weight: 800, anchor: 'middle', fill: '#34D399' });
  T(gStates, 230, -142, 'GAS', { size: 22, weight: 800, anchor: 'middle', fill: '#A78BFA' });
  T(gStates, -230, 84, 'Regular lattice\nvibrate in place', { size: 17, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB, lh: 22 });
  T(gStates, 0, 84, 'STILL CLOSE!\nrandom, slide past', { size: 17, weight: 700, anchor: 'middle', fill: '#56D69B', font: FB, lh: 22 });
  T(gStates, 230, 84, 'Widely spaced\nrapid random motion', { size: 17, weight: 700, anchor: 'middle', fill: '#DDD6FE', font: FB, lh: 22 });
  const cNoFar = chip(gStates, 'Liquids are NEVER "far apart" — only gases are ~10 diameters apart!', { size: 18, fill: '#14532D', stroke: '#56D69B', sw: 2.5, color: '#FFFFFF' });
  tr(cNoFar, 0, 172);

  // 2. Brownian Motion Microscope Cell
  const gBrown = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.accent, 'stroke-width': 4 }, gBrown);
  T(gBrown, 0, -170, 'BROWNIAN MOTION — DIRECT KINETIC PROOF', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('circle', { cx: -145, cy: 5, r: 122, fill: '#07131E', stroke: '#2DD4BF', 'stroke-width': 5 }, gBrown);
  const trailPts = [[-190, 45], [-165, -20], [-115, 18], [-148, -52], [-95, -18], [-155, 58], [-125, -5]];
  E('polyline', { points: trailPts.map(p => p.join(',')).join(' '), fill: 'none', stroke: '#FFE45C', 'stroke-width': 2.5, 'stroke-dasharray': '5 4', opacity: 0.7 }, gBrown);
  const smokeSpeck = E('circle', { cx: -145, cy: 5, r: 16, fill: ball('#FFE45C', '#B45309'), stroke: '#FFFFFF', 'stroke-width': 2 }, gBrown);
  const airMols = [];
  const rrB = rng(42);
  for (let i = 0; i < 16; i++) {
    airMols.push({
      el: E('circle', { r: 4, fill: '#38BDF8', opacity: 0.85 }, gBrown),
      ang: rrB() * TAU, rad: 30 + rrB() * 75, sp: 2.4 + rrB() * 2.5, ph: rrB() * TAU
    });
  }
  T(gBrown, 160, -82, '**Visible bright speck:**\nLarge smoke grain', { size: 21, weight: 700, anchor: 'middle', fill: '#FFE45C', boldFill: '#FFE45C', font: FB, lh: 28 });
  T(gBrown, 160, 0, '**Invisible air molecules:**\nUnequal random hits\nfrom all sides', { size: 20, weight: 700, anchor: 'middle', fill: '#38BDF8', boldFill: '#7DD3FC', font: FB, lh: 27 });
  const cNotAir = chip(gBrown, '✗ Smoke specks are NOT air molecules!', { size: 18, fill: '#7F1D1D', stroke: '#FF6B6B', sw: 2.5, color: '#FCA5A5' });
  tr(cNotAir, 160, 108);
  T(gBrown, 0, 175, 'Jittery random path proves surrounding fluid molecules move randomly!', { size: 19, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });

  // 3. Thermal Expansion & Bimetallic Strip
  const gExp = G(d.fg);
  E('rect', { x: -355, y: -220, width: 710, height: 440, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.gold, 'stroke-width': 4 }, gExp);
  T(gExp, 0, -174, 'THERMAL EXPANSION — SEPARATION GROWS, NOT ATOMS!', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const cOrder = chip(gExp, 'Expansion:   GASES  >  LIQUIDS  >  SOLIDS', { size: 22, fill: '#1E293B', stroke: '#38BDF8', sw: 3, color: '#38BDF8' });
  tr(cOrder, 0, -116);
  // Bimetallic strip demo on left
  E('rect', { x: -325, y: -62, width: 325, height: 220, rx: 16, fill: 'rgba(255,255,255,0.05)', stroke: '#475569', 'stroke-width': 2.5 }, gExp);
  T(gExp, -162, -32, 'BIMETALLIC STRIP (HEATED)', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: -298, y: 12, width: 18, height: 74, rx: 4, fill: '#94A3B8' }, gExp);
  const brassArc = E('path', { d: 'M-280,44 Q-160,44 -55,44', fill: 'none', stroke: '#F59E0B', 'stroke-width': 12, 'stroke-linecap': 'round' }, gExp);
  const ironArc = E('path', { d: 'M-280,56 Q-160,56 -55,56', fill: 'none', stroke: '#94A3B8', 'stroke-width': 10, 'stroke-linecap': 'round' }, gExp);
  T(gExp, -162, 128, 'Brass expands MORE → outer curve!', { size: 17, weight: 700, anchor: 'middle', fill: '#FDE68A', font: FB });
  // Uses on right
  T(gExp, 170, -40, '**Everyday design:**', { size: 22, weight: 800, anchor: 'middle', fill: '#56D69B', boldFill: '#56D69B' });
  T(gExp, 28, 4, '• **Railway gaps** stop buckling\n• **Slack cables** prevent winter\n   snapping on contraction\n• **Thermostats & fire alarms**\n   use bimetallic strips', { size: 19, weight: 700, fill: '#F8FAFC', boldFill: '#FFE45C', font: FB, lh: 28 });
  T(gExp, 0, 188, 'Particles vibrate wider → greater **average separation** (atoms never swell!)', { size: 18.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', boldFill: '#FFE45C', font: FB });

  // 4. Density Formula & Unit Conversion
  const gDens = G(d.fg);
  E('rect', { x: -355, y: -200, width: 710, height: 400, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.sky, 'stroke-width': 4 }, gDens);
  T(gDens, 0, -152, 'DENSITY — MASS PER UNIT VOLUME', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const eqD = chip(gDens, 'ρ  =  m  ÷  V', { size: 44, w: 320, h: 78, fill: '#0C4A6E', stroke: '#38BDF8', sw: 4, color: '#FFFFFF' });
  tr(eqD, 0, -68);
  T(gDens, 0, 10, 'ρ = density   ·   m = mass (kg or g)   ·   V = volume (m³ or cm³)', { size: 20, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  const cConv = chip(gDens, '1 g/cm³   =   1,000 kg/m³', { size: 28, w: 460, fill: '#14532D', stroke: '#56D69B', sw: 3.5, color: '#FFE45C' });
  tr(cConv, 0, 86);
  T(gDens, 0, 154, 'Multiply g/cm³ by **1,000** to convert into SI **kg/m³**!', { size: 21, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#56D69B', font: FB });

  // 5. Irregular Pebble + Eureka Displacement Practical
  const gEur = G(d.fg);
  E('rect', { x: -355, y: -220, width: 710, height: 440, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.accent, 'stroke-width': 4 }, gEur);
  T(gEur, 0, -174, 'IRREGULAR SOLID DENSITY — DRY FIRST + DISPLACEMENT', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Step 1: Dry balance
  E('rect', { x: -325, y: -120, width: 195, height: 225, rx: 14, fill: 'rgba(255,255,255,0.05)', stroke: '#38BDF8', 'stroke-width': 2.5 }, gEur);
  T(gEur, -227, -90, '1. WEIGH DRY', { size: 19, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  E('rect', { x: -292, y: 12, width: 130, height: 42, rx: 8, fill: '#334155', stroke: '#94A3B8', 'stroke-width': 3 }, gEur);
  E('rect', { x: -270, y: 20, width: 86, height: 22, rx: 4, fill: '#0F172A' }, gEur);
  T(gEur, -227, 37, 'm (g)', { size: 16, weight: 800, anchor: 'middle', fill: '#56D69B' });
  E('ellipse', { cx: -227, cy: -8, rx: 26, ry: 18, fill: '#94A3B8', stroke: '#E2E8F0', 'stroke-width': 2.5 }, gEur);
  T(gEur, -227, 84, 'Dry pebble FIRST!', { size: 17, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  // Step 2: Measuring cylinder
  E('rect', { x: -108, y: -120, width: 216, height: 225, rx: 14, fill: 'rgba(255,255,255,0.05)', stroke: '#56D69B', 'stroke-width': 2.5 }, gEur);
  T(gEur, 0, -90, '2. SUBMERGE (V₂ − V₁)', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const cyl = beaker(gEur, 84, 118, { level: 0.48, liquid: '#38BDF8' });
  tr(cyl, 0, -4);
  const pebDrop = E('ellipse', { cx: 0, cy: 28, rx: 14, ry: 10, fill: '#94A3B8', stroke: '#FFFFFF', 'stroke-width': 2 }, gEur);
  T(gEur, 0, 84, 'Eye-level meniscus!', { size: 17, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  // Step 3: Eureka can
  E('rect', { x: 130, y: -120, width: 195, height: 225, rx: 14, fill: 'rgba(255,255,255,0.05)', stroke: '#F5B731', 'stroke-width': 2.5 }, gEur);
  T(gEur, 227, -90, 'OR EUREKA CAN', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: 162, y: -42, width: 70, height: 92, rx: 6, fill: 'rgba(56,189,248,0.35)', stroke: '#CFE7F5', 'stroke-width': 3 }, gEur);
  E('line', { x1: 232, y1: -16, x2: 266, y2: 2, stroke: '#CFE7F5', 'stroke-width': 6, 'stroke-linecap': 'round' }, gEur);
  E('rect', { x: 264, y: 12, width: 38, height: 38, rx: 4, fill: 'rgba(56,189,248,0.55)', stroke: '#CFE7F5', 'stroke-width': 2.5 }, gEur);
  T(gEur, 227, 84, 'Overflow = Volume V', { size: 17, weight: 700, anchor: 'middle', fill: '#FDE68A', font: FB });
  T(gEur, 0, 158, 'Submerge gently on thin thread → **V = V₂ − V₁** → **ρ = m ÷ V**', { size: 21, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });

  // 6. Solid Pressure P = F/A (Sharp Knife Myth)
  const gSolidP = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.gold, 'stroke-width': 4 }, gSolidP);
  T(gSolidP, 0, -168, 'SOLID PRESSURE:  P = F ÷ A   (1 Pa = 1 N/m²)', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Blunt vs Sharp side-by-side
  E('rect', { x: -325, y: -118, width: 305, height: 225, rx: 16, fill: 'rgba(255,255,255,0.05)', stroke: '#94A3B8', 'stroke-width': 2.5 }, gSolidP);
  T(gSolidP, -172, -84, 'BLUNT EDGE', { size: 21, weight: 800, anchor: 'middle', fill: '#CBD5E1' });
  arrow(gSolidP, -172, -64, -172, -10, { color: '#38BDF8', width: 6, head: 14 });
  T(gSolidP, -110, -34, 'Same F', { size: 18, weight: 800, fill: '#38BDF8' });
  E('rect', { x: -232, y: -4, width: 120, height: 22, rx: 4, fill: '#94A3B8' }, gSolidP);
  T(gSolidP, -172, 46, 'Larger contact area A', { size: 18, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  T(gSolidP, -172, 82, '→ LOWER pressure P', { size: 20, weight: 800, anchor: 'middle', fill: '#94A3B8' });

  E('rect', { x: 20, y: -118, width: 305, height: 225, rx: 16, fill: 'rgba(245,183,49,0.08)', stroke: '#56D69B', 'stroke-width': 3 }, gSolidP);
  T(gSolidP, 172, -84, 'SHARP KNIFE EDGE', { size: 21, weight: 800, anchor: 'middle', fill: '#56D69B' });
  arrow(gSolidP, 172, -64, 172, -10, { color: '#38BDF8', width: 6, head: 14 });
  T(gSolidP, 234, -34, 'Same F!', { size: 18, weight: 800, fill: '#38BDF8' });
  E('polygon', { points: '150,-6 194,-6 172,22', fill: '#E2E8F0', stroke: '#FFE45C', 'stroke-width': 2.5 }, gSolidP);
  T(gSolidP, 172, 50, 'TINY contact area A', { size: 18, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(gSolidP, 172, 84, '→ HUGE pressure P!', { size: 21, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(gSolidP, 0, 156, 'Sharpening NEVER increases hand force **F** — it shrinks area **A**!', { size: 21, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });

  // 7. Bespoke Animated Fluid Depth p = ρgh Tank + Diver 15 m Calculation
  const gTank = G(d.fg);
  E('rect', { x: -360, y: -230, width: 720, height: 460, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.sky, 'stroke-width': 4 }, gTank);
  T(gTank, 0, -186, 'FLUID DEPTH TANK — Δp = h ρ g  &  TOTAL PRESSURE', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Atmospheric pressure arrows pressing down on surface
  [-245, -135, -25].forEach(x => arrow(gTank, x, -148, x, -102, { color: '#FFE45C', width: 4, head: 10 }));
  T(gTank, -135, -154, 'P_atm = 101,000 Pa (air above!)', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Seawater tank body (left side)
  E('rect', { x: -315, y: -96, width: 350, height: 245, rx: 8, fill: linGrad('#0369A1', '#0C4A6E', true), stroke: '#7DD3FC', 'stroke-width': 3.5 }, gTank);
  const tankBubs = bubbles(gTank, -295, -80, 310, 210, { n: 10, r: 5, speed: 0.25, seed: 55 });
  // Depth arrow h = 15 m
  E('line', { x1: -285, y1: -90, x2: -285, y2: 112, stroke: '#FFE45C', 'stroke-width': 3.5, 'stroke-dasharray': '6 4' }, gTank);
  T(gTank, -250, 18, 'h = 15 m', { size: 20, weight: 800, fill: '#FFE45C' });
  // Diver icon moving down to 15 m
  const diverG = G(gTank);
  E('ellipse', { cx: 0, cy: 0, rx: 32, ry: 13, fill: '#F59E0B', stroke: '#FFFFFF', 'stroke-width': 2.5 }, diverG);
  E('circle', { cx: 28, cy: -3, r: 11, fill: '#38BDF8', stroke: '#FFFFFF', 'stroke-width': 2.5 }, diverG);
  T(diverG, -6, 5, 'DIVER', { size: 11, weight: 800, anchor: 'middle', fill: '#0C1826' });
  tr(diverG, -110, 108);
  // Same-depth horizontal dashed line + "NOT shape!" note
  E('line', { x1: -310, y1: 112, x2: 30, y2: 112, stroke: '#56D69B', 'stroke-width': 2.5, 'stroke-dasharray': '5 4' }, gTank);
  T(gTank, -140, 174, 'Depends ONLY on **h, ρ, g** — NEVER vessel shape!', { size: 17.5, weight: 700, anchor: 'middle', fill: '#7DD3FC', boldFill: '#FFE45C', font: FB });
  // Right panel: formula / diver worked steps
  const hydroBox = G(gTank);
  E('rect', { x: 56, y: -116, width: 280, height: 266, rx: 16, fill: 'rgba(15,23,42,0.92)', stroke: '#2DD4BF', 'stroke-width': 3 }, hydroBox);
  T(hydroBox, 196, -80, 'HYDROSTATIC LAW', { size: 20, weight: 800, anchor: 'middle', fill: '#2DD4BF' });
  T(hydroBox, 196, -34, 'Δp  =  h × ρ × g', { size: 26, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(hydroBox, 196, 18, 'Total P = P_atm + hρg', { size: 21, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(hydroBox, 196, 66, '• h = depth (m)\n• ρ = density (kg/m³)\n• g = 10 N/kg', { size: 18, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB, lh: 26 });

  const diverBox = G(gTank);
  E('rect', { x: 56, y: -116, width: 280, height: 266, rx: 16, fill: 'rgba(15,23,42,0.95)', stroke: '#FFE45C', 'stroke-width': 3.5 }, diverBox);
  T(diverBox, 196, -82, 'DIVER WORKED EXAMPLE', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(diverBox, 74, -44, 'ρ = 1,030 kg/m³ · g = 10', { size: 17, weight: 700, fill: '#94A3B8', font: FB });
  T(diverBox, 74, -8, 'Δp = 15 × 1,030 × 10', { size: 19, weight: 800, fill: '#38BDF8', font: FB });
  T(diverBox, 74, 24, '    = **154,500 Pa**', { size: 21, weight: 800, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(diverBox, 74, 62, 'Total P = 101,000 + 154,500', { size: 17, weight: 700, fill: '#E2E8F0', font: FB });
  T(diverBox, 74, 98, '    = **255,500 Pa**', { size: 22, weight: 800, fill: '#FFFFFF', boldFill: '#56D69B', font: FB });
  T(diverBox, 74, 130, '    ≈ **256 kPa**', { size: 20, weight: 800, fill: '#56D69B', boldFill: '#56D69B', font: FB });

  d.shot(0, { set: 'stage', cast: { mole: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('brown') - 0.05, { set: 'room', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'deadpan' } } })
    .shot(at('expand') - 0.05, { set: 'stage', cast: { mole: { x: 205, y: 475, s: 0.96, mood: 'smug' } } })
    .shot(at('density') - 0.05, { set: 'stage', cast: { joule: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('eureka') - 0.05, { set: 'room', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('solidp') - 0.05, { conf: 'joule', cast: { joule: { x: 245, y: 440, s: 1.0, mood: 'annoyed' } } })
    .shot(at('hydro') - 0.05, { set: 'stage', cast: { joule: { x: 205, y: 475, s: 0.96, mood: 'smug' } } })
    .shot(at('diver') - 0.05, { set: 'stage', cast: { rohan: { x: 205, y: 495, s: 0.95, mood: 'happy' } } });

  d.pop(gStates, at('states') + 0.05, end('states') + 0.2, 780, 385);
  d.pop(gBrown, at('brown') + 0.05, end('brown') + 0.2, 780, 385);
  d.pop(gExp, at('expand') + 0.05, end('expand') + 0.2, 780, 385);
  d.pop(gDens, at('density') + 0.05, end('density') + 0.2, 780, 385);
  d.pop(gEur, at('eureka') + 0.05, end('eureka') + 0.2, 780, 385);
  d.pop(gSolidP, at('solidp') + 0.05, end('solidp') + 0.2, 785, 385);
  d.pop(gTank, at('hydro') + 0.05, end('diver') + 0.35, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('states') && t <= end('states') + 0.3) {
      pbS.set('solid', t, 0.35);
      pbL.set('liquid', t, 0.45);
      pbG.set('gas', t, 0.65);
    }
    if (t >= at('brown') && t <= end('brown') + 0.3) {
      const idx = Math.floor((t * 2.2) % trailPts.length);
      const nxt = (idx + 1) % trailPts.length;
      const f = (t * 2.2) % 1;
      attr(smokeSpeck, 'cx', lerp(trailPts[idx][0], trailPts[nxt][0], f));
      attr(smokeSpeck, 'cy', lerp(trailPts[idx][1], trailPts[nxt][1], f));
      airMols.forEach(m => {
        const a = m.ang + t * m.sp;
        const r = m.rad * (0.65 + 0.35 * Math.sin(t * 3 + m.ph));
        attr(m.el, 'cx', -145 + Math.cos(a) * r);
        attr(m.el, 'cy', 5 + Math.sin(a) * r);
      });
    }
    if (t >= at('expand') && t <= end('expand') + 0.3) {
      const bend = P(t, mid('expand', 0.45), 1.4, easeOut) * 62;
      attr(brassArc, 'd', `M-280,44 Q-160,${(44 - bend * 0.45).toFixed(1)} -55,${(44 + bend).toFixed(1)}`);
      attr(ironArc, 'd', `M-280,56 Q-160,${(56 - bend * 0.35).toFixed(1)} -55,${(56 + bend * 0.92).toFixed(1)}`);
    }
    if (t >= at('eureka') && t <= end('eureka') + 0.3) {
      const sub = P(t, mid('eureka', 0.35), 1.1, easeOut);
      cyl.set(0.45 + 0.24 * sub);
      attr(pebDrop, 'cy', lerp(-36, 28, sub));
    }
    if (t >= at('hydro')) {
      tankBubs.upd(t, 0.8);
      const isDiver = t >= at('diver') - 0.05;
      op(hydroBox, isDiver ? 0 : 1);
      op(diverBox, isDiver ? 1 : 0);
      const diveP = isDiver ? P(t, at('diver'), 1.0, easeOut) : 0.35;
      tr(diverG, -110 + Math.sin(t * 2.2) * 8, lerp(-32, 106, diveP));
    }
  };
});
