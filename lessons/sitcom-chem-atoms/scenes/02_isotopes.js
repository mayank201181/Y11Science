/* Scene 2: Isotopes & weighted Ar calculations. Definition, Chlorine-35 vs Chlorine-37 comparison,
   identical chemical vs different physical properties, radioisotopes (I-131 & C-14), Ar & Mr definition,
   SHOWPIECE Animated Isotope Twin Scale balancing 35Cl (75%) and 37Cl (25%) at Ar = 35.5,
   Silicon 3-isotope trap, and Copper reverse-Ar x/(100-x) algebra hack. */
scene('isotopes', S => {
  const { at, end, mid } = S;
  const d = sci11Director(S);

  d.add('room', sci11Room(d.bg));
  d.add('stage', sci11StageBg(d.bg));
  d.who('rohan'); d.who('dr_patel'); d.who('mole'); d.who('joule'); d.who('cell');

  // 1. Verbatim isotope definition ('def')
  const cDef = sci11Card(d.fg,
    '**ISOTOPES (MARK-SCHEME DEFINITION):**\nAtoms of the **same element** with the **same number of protons (Z)** but **different numbers of neutrons** (different mass number **A**).',
    { w: 710, size: 26, tab: 'KEY DEFINITION', tabCol: '#0F766E', stroke: SCI11.accent, boldFill: '#FFE45C' });

  // 2. Chlorine Twins Compare Panel ('cltwins' + 'chem' + 'phys')
  const twinPanel = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.violet, 'stroke-width': 4 }, twinPanel);
  const twinHead = T(twinPanel, 0, -184, 'CHLORINE ISOTOPE TWINS — SAME ELEMENT!', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const drawTwin = (cx, mass, neut, col) => {
    const b = G(twinPanel);
    E('rect', { x: cx - 155, y: -146, width: 310, height: 240, rx: 18, fill: 'rgba(255,255,255,0.05)', stroke: col, 'stroke-width': 3 }, b);
    T(b, cx - 72, -88, String(mass), { size: 36, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    T(b, cx - 72, -46, '17', { size: 36, weight: 800, anchor: 'middle', fill: '#56D69B' });
    T(b, cx + 12, -56, 'Cl', { size: 74, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(b, cx, 0, 'Protons = 17  (SAME)', { size: 20, weight: 800, anchor: 'middle', fill: '#56D69B' });
    T(b, cx, 34, `Neutrons = ${neut}  (DIFFERENT)`, { size: 20, weight: 800, anchor: 'middle', fill: col });
    T(b, cx, 68, 'Electrons = 17  (2,8,7)', { size: 20, weight: 800, anchor: 'middle', fill: '#38BDF8' });
    return b;
  };
  drawTwin(-168, 35, 18, '#38BDF8');
  drawTwin(168, 37, 20, '#A78BFA');
  const twinChemBar = chip(twinPanel, 'CHEMICAL PROPERTIES: IDENTICAL (SAME 2,8,7 ELECTRONS!)', { size: 18.5, fill: '#14532D', stroke: '#56D69B', sw: 2.5, color: '#FFFFFF' });
  tr(twinChemBar, 0, 140);
  const twinPhysBar = chip(twinPanel, 'PHYSICAL PROPERTIES: DIFFER SLIGHTLY (DENSITY · DIFFUSION · MP)', { size: 17.5, fill: '#78350F', stroke: '#F5B731', sw: 2.5, color: '#FFE45C' });
  tr(twinPhysBar, 0, 190);

  // 3. Radioisotopes ('radio')
  const cRadio = sci11Card(d.fg,
    '**RADIOACTIVE ISOTOPES (RADIOISOTOPES)**\n• Unstable nuclei decay, emitting radiation\n• **Iodine-131:** medical thyroid treatment\n• **Carbon-14 (6p, 8n):** carbon dating — still **2,4** electrons, so **identical chemistry to ¹²C**!',
    { w: 710, size: 24, tab: 'UNSTABLE NUCLEI', tabCol: '#15803D', stroke: SCI11.emerald, boldFill: '#FFE45C' });

  // 4. Relative Atomic Mass Ar & Mr definition ('ardef')
  const cArDef = sci11Card(d.fg,
    '**Relative Atomic Mass (Ar):**\nWeighted mean mass of an atom relative to **1/12 of a carbon-12 atom** (NO units).\n**Relative Formula Mass (Mr):** sum of Ar values — e.g. **Mr(H₂O) = 2×1 + 16 = 18**.',
    { w: 710, size: 24, tab: 'CARBON-12 SCALE', tabCol: '#0F766E', stroke: SCI11.accent, boldFill: '#FFE45C' });

  // 5. SHOWPIECE: Animated Isotope Twin Scale ('scale' + 'check')
  const scalePanel = G(d.fg);
  E('rect', { x: -355, y: -232, width: 710, height: 464, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.gold, 'stroke-width': 4 }, scalePanel);
  T(scalePanel, 0, -186, 'ISOTOPE TWIN SCALE — CHLORINE WEIGHTED Ar', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(scalePanel, 0, -148, 'Ar  =  Σ (isotopic mass × % abundance) ÷ 100', { size: 20, weight: 800, anchor: 'middle', fill: '#BAE6FD', font: FB });

  // Scale beam & pans (pivot at y = 26, x shifts cleanly from 0 to -85 to show balance at 35.5!)
  const pivotX = -75, pivotY = 46;
  // Base pedestal & ruler bar (35.0 at x=-150, 36.0 at x=0, 37.0 at x=+150 -> 35.5 is at x=-75!)
  E('rect', { x: -210, y: 84, width: 420, height: 10, rx: 5, fill: '#334155', stroke: '#64748B', 'stroke-width': 2 }, scalePanel);
  [[-150, '35.0'], [-75, '35.5'], [0, '36.0'], [75, '36.5'], [150, '37.0']].forEach(([rx, lbl]) => {
    E('line', { x1: rx, y1: 76, x2: rx, y2: 102, stroke: rx === -75 ? '#FFE45C' : '#94A3B8', 'stroke-width': rx === -75 ? 4 : 2 }, scalePanel);
    T(scalePanel, rx, 122, lbl, { size: rx === -75 ? 21 : 17, weight: 800, anchor: 'middle', fill: rx === -75 ? '#FFE45C' : '#94A3B8' });
  });
  // Sliding fulcrum triangle
  const fulcrum = G(scalePanel);
  E('polygon', { points: '0,0 -20,38 20,38', fill: '#F5B731', stroke: '#FFF7C2', 'stroke-width': 2.5 }, fulcrum);
  tr(fulcrum, pivotX, pivotY);

  // Tilting balance beam
  const beamG = G(scalePanel); tr(beamG, pivotX, pivotY);
  E('rect', { x: -165, y: -6, width: 465, height: 12, rx: 6, fill: '#CBD5E1', stroke: '#475569', 'stroke-width': 2 }, beamG);
  // Left pan at x = -75 (relative to pivotX=-75 -> stage -150): 3 stacked Cl-35 blocks = 75%!
  for (let k = 0; k < 3; k++) {
    E('rect', { x: -125, y: -44 - k * 34, width: 100, height: 30, rx: 7, fill: '#0284C7', stroke: '#38BDF8', 'stroke-width': 2.5 }, beamG);
    T(beamG, -75, -23 - k * 34, '³⁵Cl', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  }
  T(beamG, -75, -148, '75%  (3 parts)', { size: 19, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  // Right pan at x = +225 (relative to pivotX=-75 -> stage +150): 1 Cl-37 block = 25%!
  E('rect', { x: 175, y: -44, width: 100, height: 30, rx: 7, fill: '#6D28D9', stroke: '#A78BFA', 'stroke-width': 2.5 }, beamG);
  T(beamG, 225, -23, '³⁷Cl', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(beamG, 225, -56, '25%  (1 part)', { size: 19, weight: 800, anchor: 'middle', fill: '#C4B5FD' });

  // Live arithmetic readout bar at bottom of scale panel
  const eqBox = E('rect', { x: -328, y: 138, width: 656, height: 76, rx: 14, fill: 'rgba(20,83,45,0.65)', stroke: '#56D69B', 'stroke-width': 3 }, scalePanel);
  const scaleEq1 = T(scalePanel, 0, 169, '(35 × 75  +  37 × 25) ÷ 100  =  (2,625 + 925) ÷ 100', { size: 19.5, weight: 800, anchor: 'middle', fill: '#F8FAFC', font: FB });
  const scaleEq2 = T(scalePanel, 0, 200, '=  3,550 ÷ 100  =  35.5   (closer to 35!)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // 6. Silicon 3-Isotope Trap Panel ('si')
  const siPanel = G(d.fg);
  E('rect', { x: -355, y: -220, width: 710, height: 440, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.sky, 'stroke-width': 4 }, siPanel);
  T(siPanel, 0, -172, 'THREE-ISOTOPE EXAM TRAP — SILICON (Si)', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  [
    ['²⁸Si', '92.2%', '28 × 92.2 = 2,581.6', -222, '#38BDF8'],
    ['²⁹Si', '4.7%', '29 × 4.7 = 136.3', 0, '#A78BFA'],
    ['³⁰Si', '3.1%', '30 × 3.1 = 93.0', 222, '#56D69B'],
  ].forEach(([iso, pct, calc, cx, col]) => {
    E('rect', { x: cx - 102, y: -136, width: 204, height: 118, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.5 }, siPanel);
    T(siPanel, cx, -98, `${iso}  (${pct})`, { size: 22, weight: 800, anchor: 'middle', fill: col });
    T(siPanel, cx, -52, calc, { size: 17.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  });
  E('rect', { x: -322, y: 6, width: 644, height: 84, rx: 14, fill: 'rgba(20,83,45,0.6)', stroke: '#56D69B', 'stroke-width': 3 }, siPanel);
  T(siPanel, 0, 42, 'Ar = (2,581.6 + 136.3 + 93.0) ÷ 100', { size: 21, weight: 800, anchor: 'middle', fill: '#F8FAFC', font: FB });
  T(siPanel, 0, 74, '= 2,810.9 ÷ 100  =  28.1  (1 d.p.)', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const siTrap = chip(siPanel, '✗ NEVER SKIP ÷ 100 (2811!)   ·   ✗ NEVER DIVIDE BY 3!', { size: 18, fill: '#7F1D1D', stroke: '#FF6B6B', sw: 3, color: '#FFE45C' });
  tr(siTrap, 0, 154);

  // 7. Reverse Ar Algebra Hack — Copper ('cu')
  const cuSteps = sci11Steps(d.fg, 'REVERSE Ar ALGEBRA HACK — COPPER (Ar = 63.5)', [
    ['LET x', '⁶³Cu = x%  and  ⁶⁵Cu = (100 − x)%'],
    ['SET UP', '(63x + 65(100 − x)) ÷ 100 = 63.5'],
    ['EXPAND', '63x + 6,500 − 65x = 6,350'],
    ['SOLVE', '6,500 − 2x = 6,350  →  2x = 150'],
    ['ANSWER', '**x = 75% ⁶³Cu**  and  **25% ⁶⁵Cu**!'],
  ], { w: 720, stroke: SCI11.violet });

  d.shot(0, { set: 'room', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('cltwins') - 0.05, { set: 'stage', cast: { mole: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('chem') - 0.05, { set: 'stage', cast: { mole: { x: 205, y: 475, s: 0.96, mood: 'smug' } } })
    .shot(at('phys') - 0.05, { set: 'stage', cast: { joule: { x: 205, y: 475, s: 0.96, mood: 'neutral' } } })
    .shot(at('radio') - 0.05, { conf: 'cell', cast: { cell: { x: 245, y: 440, s: 1.0, mood: 'happy' } } })
    .shot(at('ardef') - 0.05, { set: 'stage', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('scale') - 0.05, { set: 'stage', cast: { mole: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('check') - 0.05, { set: 'stage', cast: { joule: { x: 205, y: 475, s: 0.96, mood: 'smug' } } })
    .shot(at('si') - 0.05, { set: 'stage', cast: { rohan: { x: 205, y: 495, s: 0.95, mood: 'shock' } } })
    .shot(at('cu') - 0.05, { set: 'stage', cast: { mole: { x: 205, y: 475, s: 0.96, mood: 'smug' } } });

  d.pop(cDef, at('def') + 0.06, end('def') + 0.2, 780, 365);
  d.pop(twinPanel, at('cltwins') + 0.05, end('phys') + 0.2, 780, 385);
  d.pop(cRadio, at('radio') + 0.06, end('radio') + 0.2, 785, 375);
  d.pop(cArDef, at('ardef') + 0.06, end('ardef') + 0.2, 780, 375);
  d.pop(scalePanel, at('scale') + 0.05, end('check') + 0.2, 780, 385);
  d.pop(siPanel, at('si') + 0.06, end('si') + 0.2, 780, 385);
  d.pop(cuSteps, at('cu') + 0.06, end('cu') + 0.3, 780, 385);

  return t => {
    d.upd(t);
    // Twin comparison highlight progression
    if (t >= at('cltwins') && t <= end('phys') + 0.3) {
      const onChem = t >= at('chem') - 0.05;
      const onPhys = t >= at('phys') - 0.05;
      op(twinChemBar, onChem ? (onPhys ? 0.45 : 1) : 0);
      op(twinPhysBar, onPhys ? P(t, at('phys') + 0.1, 0.35) : 0);
      setText(twinHead, onPhys ? 'DIFFERENT MASS → SLIGHTLY DIFFERENT PHYSICAL PROPERTIES'
        : onChem ? 'SAME ELECTRONS (2,8,7) → IDENTICAL CHEMICAL PROPERTIES'
        : 'CHLORINE ISOTOPE TWINS — SAME ELEMENT!');
    }
    // Animate Isotope Twin Scale settling to level balance at 35.5
    if (t >= at('scale') && t <= end('check') + 0.3) {
      const settle = clamp((t - at('scale')) / 2.2);
      const tilt = Math.sin(settle * Math.PI * 2.5) * (1 - settle) * 11;
      const onCheck = t >= at('check') - 0.05;
      const fx = lerp(0, pivotX, easeOut(clamp((t - at('scale')) / 1.2)));
      tr(fulcrum, fx, pivotY);
      tr(beamG, fx, pivotY, 1, onCheck ? Math.sin(t * 2.5) * 1.2 : tilt);
      setText(scaleEq1, onCheck ? 'Sanity check: 75% + 25% = 100%  ·  Majority isotope wins!'
        : '(35 × 75  +  37 × 25) ÷ 100  =  (2,625 + 925) ÷ 100');
      setText(scaleEq2, onCheck ? 'Ar = 35.5 sits closer to 35 than 37  ✓'
        : '=  3,550 ÷ 100  =  35.5   (Periodic Table value!)');
    }
    // Step through Reverse Ar Copper algebra
    if (t >= at('cu')) {
      const f = clamp((t - at('cu')) / Math.max(1, end('cu') - at('cu')));
      cuSteps.step(1 + f * 5.8);
    }
  };
});
