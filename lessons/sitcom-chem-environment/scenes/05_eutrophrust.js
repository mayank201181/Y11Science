/* Scene 5: Eutrophication & rusting prevention.
   NPK & Leaching Card -> SHOWPIECE 1: 5-Stage Animated Eutrophication Pond & Dissolved-O2 Crash Meter ->
   Prevention Checklist -> Rusting Equation & Al2O3 Contrast -> SHOWPIECE 2: Three-Test-Tube Rusting Proof ->
   Barrier Methods & Tin Scratch Trap -> SHOWPIECE 3: Galvanised Steel & Sacrificial Zinc Shield. */
scene('eutrophrust', S => {
  const { at, end, mid } = S;
  const d = sci11Director(S);

  d.add('stage', sci11StageBg(d.bg));
  d.who('rohan'); d.who('dr_patel'); d.who('mole'); d.who('cell');

  // 1. NPK Fertilisers & Leaching ('npk')
  const cNPK = sci11Card(d.fg,
    '**NPK FERTILISERS & LEACHING (4BI1, NOT 4CH1):**\n• Crops need **N**itrogen, **P**hosphorus, and **K**alium (potassium)\n• Common N fertilisers: **NH₄NO₃**, **(NH₄)₂SO₄**, **urea**\n• **Leaching:** rainwater dissolves excess nitrates/phosphates and washes them into rivers → triggers **eutrophication**!',
    { w: 714, size: 22.5, tab: 'NPK & LEACHING', tabCol: '#15803D', stroke: SCI11.emerald, boldFill: '#FFE45C' });

  // 2. SHOWPIECE 1: 5-Stage Eutrophication Pond & O2 Crash Meter ('eutro')
  const pondPanel = G(d.fg);
  E('rect', { x: -358, y: -234, width: 716, height: 468, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: '#22C55E', 'stroke-width': 4 }, pondPanel);
  T(pondPanel, 0, -190, 'EUTROPHICATION (4BI1) — THE 5-STEP OXYGEN CRASH', { size: 21.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left: Animated cross-section of lake (-330..+40, y: -146..+72)
  E('rect', { x: -332, y: -146, width: 374, height: 220, rx: 14, fill: '#0C4A6E', stroke: '#38BDF8', 'stroke-width': 3 }, pondPanel);
  // Dark water overlay when algae block light
  const darkWater = E('rect', { x: -330, y: -108, width: 370, height: 180, rx: 10, fill: '#020617' }, pondPanel);
  // Sunlight rays at top
  const sunRays = G(pondPanel);
  [-270, -190, -110, -30].forEach(rx => E('line', { x1: rx, y1: -162, x2: rx + 14, y2: -112, stroke: '#FBBF24', 'stroke-width': 4, 'stroke-linecap': 'round' }, sunRays));
  // Algal bloom mat across water surface
  const algaeMat = E('rect', { x: -330, y: -144, width: 370, height: 34, rx: 8, fill: '#16A34A', stroke: '#86EFAC', 'stroke-width': 2 }, pondPanel);
  const algaeLbl = T(pondPanel, -145, -121, 'ALGAL BLOOM BLOCKS SUNLIGHT!', { size: 15, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  // Submerged plants (turn brown/die)
  const plantsG = G(pondPanel);
  [-280, -210, -140].forEach(px => E('path', { d: `M${px},70 Q${px - 12},34 ${px},6 Q${px + 12},34 ${px},70`, fill: '#22C55E', stroke: '#14532D', 'stroke-width': 2 }, plantsG));
  const deadPlants = G(pondPanel);
  [-280, -210, -140].forEach(px => E('path', { d: `M${px},70 Q${px + 18},54 ${px + 34},64`, fill: 'none', stroke: '#92400E', 'stroke-width': 6, 'stroke-linecap': 'round' }, deadPlants));
  // Aerobic bacteria dots
  const bactG = G(pondPanel);
  for (let i = 0; i < 8; i++) E('circle', { cx: -292 + i * 38, cy: 38 + (i % 2) * 16, r: 5.5, fill: '#F59E0B', stroke: '#FEF3C7', 'stroke-width': 1.5 }, bactG);
  // Fish (healthy vs suffocated)
  const fishG = G(pondPanel); tr(fishG, -58, -16);
  E('ellipse', { rx: 28, ry: 14, fill: '#38BDF8', stroke: '#E0F2FE', 'stroke-width': 2 }, fishG);
  E('polygon', { points: '-26,0 -44,-12 -44,12', fill: '#0284C7' }, fishG);
  E('circle', { cx: 14, cy: -3, r: 3.5, fill: '#0F172A' }, fishG);
  const fishX = T(pondPanel, -58, -50, 'SUFFOCATED!', { size: 15, weight: 800, anchor: 'middle', fill: '#FF6B6B' });

  // Right: Dissolved O2 meter + 5-step tracker
  const o2m = meter(pondPanel, { w: 256, h: 24, color: '#38BDF8', label: 'Dissolved O₂ Level', labelSize: 18, labelFill: '#BAE6FD' });
  tr(o2m, 68, -118);
  const eutSteps = [
    '1. Excess NO₃⁻ / PO₄³⁻ enter',
    '2. Rapid algal bloom forms',
    '3. Light blocked → plants die',
    '4. Aerobic bacteria use O₂',
    '5. O₂ crashes → fish suffocate!',
  ].map((txt, i) => T(pondPanel, 68, -44 + i * 32, txt, { size: 16.5, weight: 700, fill: i === 4 ? '#FF6B6B' : '#F8FAFC', font: FB }));

  const eutChip = chip(pondPanel, 'FISH DIE FROM LACK OF O₂ — NOT DIRECT NITRATE POISON!', { size: 17.5, fill: '#7F1D1D', stroke: '#FCA5A5', sw: 2.5, color: '#FFFFFF' });
  tr(eutChip, 0, 178);

  // 3. Eutrophication Prevention ('eutrofix')
  const fixSteps = sci11Steps(d.fg, 'HOW FARMERS PREVENT EUTROPHICATION', [
    ['Timing/Dose', 'Apply fertiliser in **right amount & right season**'],
    ['Slow-Release', 'Use **slow-release** fertiliser formulations'],
    ['Buffer Strips', 'Plant **vegetation buffer strips** along rivers'],
  ], { w: 724, stroke: '#56D69B' });

  // 4. Rusting Definition + Aluminium Contrast ('rustdef')
  const rustComp = sci11Compare(d.fg,
    { title: 'IRON RUSTING (FLAKY)', col: '#F97316', body: '**Iron + Oxygen + Water → Hydrated iron(III) oxide**\n\nFlakes off, exposing fresh iron!\n\nNeeds **BOTH H₂O & O₂** (salt/acid speed it up).' },
    { title: 'ALUMINIUM (SELF-PROTECTING)', col: '#38BDF8', body: 'More reactive than iron, yet does **NOT** corrode away!\n\nForms a thin, tough, sticking **Al₂O₃** layer that seals the metal.' },
    { w: 724 });

  // 5. SHOWPIECE 2: Three-Test-Tube Rusting Proof ('tubes')
  const tubePanel = G(d.fg);
  E('rect', { x: -358, y: -230, width: 716, height: 460, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.gold, 'stroke-width': 4 }, tubePanel);
  T(tubePanel, 0, -186, 'THREE-TEST-TUBE PROOF: BOTH WATER & OXYGEN NEEDED', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Tube A: Water + Air -> RUSTS
  const tA = G(tubePanel); tr(tA, -225, -4);
  const ttA = testTube(tA, 62, 206, { level: 0.56, liquid: '#38BDF8' });
  const nailA = E('line', { x1: -10, y1: -8, x2: 12, y2: 78, stroke: '#94A3B8', 'stroke-width': 8, 'stroke-linecap': 'round' }, tA);
  const rustA = E('line', { x1: -10, y1: -8, x2: 12, y2: 78, stroke: '#EA580C', 'stroke-width': 11, 'stroke-linecap': 'round', 'stroke-dasharray': '10 6' }, tA);
  T(tA, 0, -124, 'TUBE A', { size: 20, weight: 800, anchor: 'middle', fill: '#FF6B6B' });
  T(tA, 0, 130, 'Water + Air', { size: 16.5, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });
  T(tA, 0, 154, '(both present)', { size: 15, weight: 700, anchor: 'middle', fill: '#94A3B8', font: FB });
  T(tA, 0, 186, 'RUSTS! ✓', { size: 20, weight: 800, anchor: 'middle', fill: '#FF6B6B' });

  // Tube B: Boiled Water + Oil Layer -> NO RUST
  const tB = G(tubePanel); tr(tB, 0, -4);
  const ttB = testTube(tB, 62, 206, { level: 0.56, liquid: '#38BDF8' });
  E('rect', { x: -29, y: -28, width: 58, height: 18, fill: '#FBBF24', opacity: 0.85 }, tB);
  T(tB, 0, -15, 'OIL', { size: 13, weight: 800, anchor: 'middle', fill: '#0F172A' });
  E('line', { x1: -10, y1: 0, x2: 12, y2: 78, stroke: '#CBD5E1', 'stroke-width': 8, 'stroke-linecap': 'round' }, tB);
  T(tB, 0, -124, 'TUBE B', { size: 20, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(tB, 0, 130, 'Boiled H₂O + Oil', { size: 16.5, weight: 700, anchor: 'middle', fill: '#FDE68A', font: FB });
  T(tB, 0, 154, '(no O₂)', { size: 15, weight: 700, anchor: 'middle', fill: '#94A3B8', font: FB });
  T(tB, 0, 186, 'NO RUST', { size: 20, weight: 800, anchor: 'middle', fill: '#56D69B' });

  // Tube C: Dry Air + Anhydrous CaCl2 -> NO RUST
  const tC = G(tubePanel); tr(tC, 225, -4);
  const ttC = testTube(tC, 62, 206, { level: 0, liquid: '#38BDF8' });
  E('rect', { x: -28, y: 54, width: 56, height: 34, rx: 12, fill: '#A78BFA', opacity: 0.7 }, tC);
  T(tC, 0, 76, 'CaCl₂', { size: 13.5, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  E('line', { x1: -10, y1: -56, x2: 12, y2: 24, stroke: '#CBD5E1', 'stroke-width': 8, 'stroke-linecap': 'round' }, tC);
  T(tC, 0, -124, 'TUBE C', { size: 20, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(tC, 0, 130, 'Dry Air + CaCl₂', { size: 16.5, weight: 700, anchor: 'middle', fill: '#DDD6FE', font: FB });
  T(tC, 0, 154, '(no H₂O)', { size: 15, weight: 700, anchor: 'middle', fill: '#94A3B8', font: FB });
  T(tC, 0, 186, 'NO RUST', { size: 20, weight: 800, anchor: 'middle', fill: '#56D69B' });

  // 6. Barrier Methods & Scratch Trap ('barrier')
  const cBar = sci11Card(d.fg,
    '**BARRIER METHODS (KEEP O₂ & H₂O OUT):**\n• **Paint** (cars, bridges), **oil / grease** (tools), **plastic** coating, **electroplating**\n• **Weakness:** ALL barrier-only methods **FAIL if scratched**!\n• Scratched **tin-plated** steel cans rust fast because **tin is LESS reactive than iron**!',
    { w: 714, size: 22.5, tab: 'BARRIER ONLY', tabCol: '#B45309', stroke: '#F59E0B', boldFill: '#FFE45C' });

  // 7. SHOWPIECE 3: Galvanised Steel & Sacrificial Zinc Shield ('sacrificial')
  const galvPanel = G(d.fg);
  E('rect', { x: -358, y: -226, width: 716, height: 452, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: '#56D69B', 'stroke-width': 4 }, galvPanel);
  T(galvPanel, 0, -182, 'GALVANISING & SACRIFICIAL PROTECTION', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Steel slab coated with Zinc with a V-scratch right down to steel!
  E('rect', { x: -292, y: -62, width: 584, height: 84, rx: 8, fill: '#475569', stroke: '#94A3B8', 'stroke-width': 3 }, galvPanel);
  T(galvPanel, 0, -10, 'IRON / STEEL PROTECTED — ZERO RUST!', { size: 19, weight: 800, anchor: 'middle', fill: '#E2E8F0' });
  // Left & right Zinc coating halves leaving a scratch gap at x: -28..+28
  E('rect', { x: -292, y: -96, width: 264, height: 34, rx: 4, fill: '#38BDF8', stroke: '#BAE6FD', 'stroke-width': 2.5 }, galvPanel);
  E('rect', { x: 28, y: -96, width: 264, height: 34, rx: 4, fill: '#38BDF8', stroke: '#BAE6FD', 'stroke-width': 2.5 }, galvPanel);
  T(galvPanel, -160, -72, 'ZINC COAT (Zn)', { size: 16.5, weight: 800, anchor: 'middle', fill: '#0C1826' });
  T(galvPanel, 160, -72, 'ZINC COAT (Zn)', { size: 16.5, weight: 800, anchor: 'middle', fill: '#0C1826' });
  T(galvPanel, 0, -112, 'SCRATCHED!', { size: 16, weight: 800, anchor: 'middle', fill: '#FF6B6B' });
  const eArrL = arrow(galvPanel, -70, -74, -8, -50, { color: '#FFE45C', width: 4 });
  const eArrR = arrow(galvPanel, 70, -74, 8, -50, { color: '#FFE45C', width: 4 });

  // 3 concise protection boxes below
  [
    [-226, '1. GALVANISING (Zn)', 'Barrier + Sacrificial\n(Zn > Fe reactivity!)', '#56D69B'],
    [0, '2. SACRIFICIAL BLOCKS', 'Zn / Mg on ship hulls\n(Cu < Fe → FAILS!)', '#38BDF8'],
    [226, '3. STAINLESS STEEL', 'Alloy: Fe + Cr + Ni\nDoes not rust!', '#A78BFA'],
  ].forEach(([cx, h1, b1, col]) => {
    E('rect', { x: cx - 104, y: 46, width: 208, height: 148, rx: 14, fill: 'rgba(15,23,42,0.9)', stroke: col, 'stroke-width': 2.5 }, galvPanel);
    T(galvPanel, cx, 82, h1, { size: 16.5, weight: 800, anchor: 'middle', fill: col });
    b1.split('\n').forEach((ln, k) => T(galvPanel, cx, 122 + k * 32, ln, { size: 16, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB }));
  });

  d.shot(0, { conf: 'cell', cast: { cell: { x: 240, y: 440, s: 1.0, mood: 'neutral' } } })
    .shot(at('eutro') - 0.05, { set: 'stage', cast: { cell: { x: 205, y: 470, s: 0.96, mood: 'shock' } } })
    .shot(at('eutrofix') - 0.05, { set: 'stage', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('rustdef') - 0.05, { set: 'stage', cast: { mole: { x: 205, y: 470, s: 0.96, mood: 'neutral' } } })
    .shot(at('tubes') - 0.05, { set: 'stage', cast: { rohan: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('barrier') - 0.05, { conf: 'dr_patel', cast: { dr_patel: { x: 240, y: 455, s: 1.0, mood: 'deadpan' } } })
    .shot(at('sacrificial') - 0.05, { set: 'stage', cast: { mole: { x: 205, y: 470, s: 0.96, mood: 'smug' } } });

  d.pop(cNPK, at('npk') + 0.06, end('npk') + 0.2, 785, 375);
  d.pop(pondPanel, at('eutro') + 0.05, end('eutro') + 0.25, 780, 382);
  d.pop(fixSteps, at('eutrofix') + 0.05, end('eutrofix') + 0.2, 780, 375);
  d.pop(rustComp, at('rustdef') + 0.06, end('rustdef') + 0.2, 780, 375);
  d.pop(tubePanel, at('tubes') + 0.05, end('tubes') + 0.25, 780, 382);
  d.pop(cBar, at('barrier') + 0.06, end('barrier') + 0.2, 785, 375);
  d.pop(galvPanel, at('sacrificial') + 0.05, end('sacrificial') + 0.3, 780, 382);

  return t => {
    d.upd(t);
    if (t >= at('eutro') - 0.05 && t <= end('eutro') + 0.35) {
      const f = clamp((t - at('eutro')) / Math.max(1, end('eutro') - at('eutro')));
      op(algaeMat, P(f, 0.16, 0.16, easeOut));
      op(algaeLbl, P(f, 0.24, 0.12, linear));
      op(sunRays, 1 - P(f, 0.28, 0.16, linear) * 0.78);
      op(darkWater, P(f, 0.32, 0.22, linear) * 0.58);
      op(plantsG, 1 - P(f, 0.42, 0.18, linear));
      op(deadPlants, P(f, 0.45, 0.18, linear));
      op(bactG, P(f, 0.55, 0.16, linear));
      const o2Lvl = lerp(0.92, 0.08, P(f, 0.56, 0.3, easeOut));
      o2m.set(o2Lvl);
      const deadFish = P(f, 0.76, 0.14, easeOut);
      tr(fishG, -58, lerp(-16, -86, deadFish), 1, lerp(0, 180, deadFish));
      op(fishX, deadFish);
      eutSteps.forEach((st, i) => op(st, P(f, i * 0.17, 0.12, linear)));
      op(eutChip, P(f, 0.82, 0.12, pop));
    }
    if (t >= at('eutrofix') && t <= end('eutrofix') + 0.3) {
      const f = clamp((t - at('eutrofix')) / Math.max(1, end('eutrofix') - at('eutrofix')));
      fixSteps.step(1 + f * 3.1);
    }
    if (t >= at('tubes') - 0.05 && t <= end('tubes') + 0.35) {
      op(tA, P(t, at('tubes') + 0.05, 0.35, easeOut));
      op(rustA, P(t, mid('tubes', 0.14), 0.7, easeOut));
      op(tB, P(t, mid('tubes', 0.34), 0.4, easeOut));
      op(tC, P(t, mid('tubes', 0.65), 0.4, easeOut));
    }
    if (t >= at('sacrificial') - 0.05 && t <= end('sacrificial') + 0.35) {
      eArrL.set(P(t, mid('sacrificial', 0.2), 0.6, easeOut));
      eArrR.set(P(t, mid('sacrificial', 0.25), 0.6, easeOut));
    }
  };
});
