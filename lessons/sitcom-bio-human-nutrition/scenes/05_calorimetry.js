/* Scene 5: Edexcel Core Practical 2.33B — Investigating Energy Content in a Food Sample.
   Bespoke showpieces: Animated Boiling-Tube Calorimetry Lab Rig (testTube + thermometer + flame + heatWaves),
   Step-by-Step Biscuit Worked Example (4,200 J/g), Crisp Mystery Gap Bar (2.5 vs 21 kJ/g),
   Heat-Loss + Incomplete Combustion Soot Diagram, and School Lab vs Bomb Calorimeter Upgrades. */
scene('calorimetry', S => {
  const { at, end, mid } = S;
  const d = sci11Director(S);

  d.add('stage', sci11StageBg(d.bg));
  d.add('room', sci11Room(d.bg));
  d.who('rohan'); d.who('dr_patel'); d.who('mole'); d.who('joule');

  // 1. Showpiece 1: Animated Boiling-Tube Calorimetry Lab Rig ('setup')
  const rigPanel = G(d.fg);
  E('rect', { x: -355, y: -235, width: 710, height: 470, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.gold, 'stroke-width': 4 }, rigPanel);
  T(rigPanel, 0, -190, 'CORE PRACTICAL 2.33B — BURNING FOOD CALORIMETRY', { size: 22.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Left side apparatus around x = -200
  const tube = testTube(rigPanel, 64, 174, { level: 0.56, liquid: '#38BDF8' }); tr(tube, -200, -30);
  const therm = thermometer(rigPanel, 154, '#EF4444'); tr(therm, -200, 22, 0.72);
  // Mounted needle + burning dry food beneath boiling tube
  E('line', { x1: -298, y1: 124, x2: -200, y2: 96, stroke: '#CBD5E1', 'stroke-width': 5, 'stroke-linecap': 'round' }, rigPanel);
  E('rect', { x: -328, y: 118, width: 42, height: 14, rx: 5, fill: '#92400E', stroke: SC_INK, 'stroke-width': 2 }, rigPanel);
  E('ellipse', { cx: -200, cy: 96, rx: 16, ry: 12, fill: '#D97706', stroke: '#FEF3C7', 'stroke-width': 2 }, rigPanel);
  const flame = G(rigPanel); tr(flame, -200, 86);
  E('path', { d: 'M0,0 C-18,-10 -14,-38 0,-56 C14,-38 18,-10 0,0 Z', fill: '#F97316' }, flame);
  E('path', { d: 'M0,-2 C-9,-10 -7,-24 0,-34 C7,-24 9,-10 0,-2 Z', fill: '#FFE45C' }, flame);
  const hw = heatWaves(rigPanel, { n: 3, h: 48, spacing: 18, color: '#FB923C', width: 4 }); tr(hw, -200, 58);
  const tempLbl = T(rigPanel, -126, -76, 'T₁ → T₂', { size: 21, weight: 800, fill: '#FF6B6B' });
  T(rigPanel, -200, 162, '20 cm³ (= 20 g) cold water\n+ weighed food on needle', { size: 16, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB, lh: 21 });

  // Right side 4 method steps
  const mSteps = [
    ['STEP 1', '20 cm³ (= 20 g) cold water in\nboiling tube; record initial T₁', '#38BDF8', -100],
    ['STEP 2', 'Weigh dry food (m) on balance\nand impale on mounted needle', '#F5B731', -12],
    ['STEP 3', 'Ignite in Bunsen; burn under\ntube (relight until finished)', '#FB923C', 76],
    ['STEP 4', 'Stir gently; record peak T₂\nso ΔT = T₂ − T₁', '#56D69B', 164],
  ];
  const mEls = mSteps.map(([tag, desc, col, y]) => {
    const g = G(rigPanel); tr(g, 152, y);
    E('rect', { x: -178, y: -36, width: 356, height: 74, rx: 12, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.5 }, g);
    T(g, -162, -10, tag, { size: 16.5, weight: 800, fill: col });
    T(g, -88, -10, desc, { size: 15, weight: 700, fill: '#F8FAFC', font: FB, lh: 20 });
    return g;
  });

  // 2. Formula Board ('form')
  const formPanel = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.accent, 'stroke-width': 4 }, formPanel);
  T(formPanel, 0, -178, 'CALORIMETRY EQUATIONS — ENERGY PER GRAM', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const cChip = chip(formPanel, 'Specific heat capacity of water:  c = 4.2 J / (g °C)', { size: 21, fill: '#1E3A5F', stroke: '#38BDF8', sw: 2.5, color: '#E0F2FE' });
  tr(cChip, 0, -120);
  E('rect', { x: -316, y: -74, width: 632, height: 84, rx: 16, fill: 'rgba(255,255,255,0.06)', stroke: '#56D69B', 'stroke-width': 3 }, formPanel);
  T(formPanel, 0, -38, 'Energy transferred to water (J):', { size: 18, weight: 700, anchor: 'middle', fill: '#56D69B', font: FB });
  T(formPanel, 0, -6, 'E  =  mass of water (g)  ×  4.2  ×  ΔT', { size: 26, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  E('rect', { x: -316, y: 30, width: 632, height: 102, rx: 16, fill: 'rgba(245,183,49,0.16)', stroke: '#FFE45C', 'stroke-width': 4 }, formPanel);
  T(formPanel, 0, 66, 'ENERGY PER GRAM OF FOOD (J/g):', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(formPanel, 0, 108, '(m_water × 4.2 × ΔT)  ÷  mass of food (g)', { size: 25, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(formPanel, 0, 178, 'Why divide by food mass?  **Fair comparison** between different sample sizes!', { size: 18.5, weight: 700, anchor: 'middle', fill: '#56D69B', boldFill: '#FFE45C', font: FB });

  // 3. Showpiece 2: Worked Example — Biscuit 4,200 J/g ('ex1')
  const ex1Panel = sci11Steps(d.fg, 'WORKED EXAMPLE — 0.50 g BISCUIT (EDEXCEL 2.33B)', [
    ['GIVEN', '0.50 g biscuit · 25 g water · 20 → 40 °C'],
    ['STEP 1', 'ΔT = 40 − 20 = **20 °C**'],
    ['STEP 2', 'Energy = 25 × 4.2 × 20 = **2,100 J**'],
    ['STEP 3', 'Per gram = 2,100 ÷ 0.50 = **4,200 J/g**'],
    ['IN kJ/g', '4,200 ÷ 1,000 = **4.2 kJ/g**'],
  ], { w: 716, stroke: SCI11.gold });

  // 4. Crisp Mystery Bar Comparison ('crisp')
  const crispPanel = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.rose, 'stroke-width': 4 }, crispPanel);
  T(crispPanel, 0, -180, 'THE CRISP MYSTERY — WHERE DID ~90% GO?', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(crispPanel, 0, -142, '1.0 g crisp · 20 g water · ΔT = 30 °C  →  20 × 4.2 × 30 = **2,520 J/g**', { size: 19, weight: 700, anchor: 'middle', fill: '#E2E8F0', boldFill: '#56D69B', font: FB });
  // Bar 1: Lab value (2.5 kJ/g)
  T(crispPanel, -310, -76, 'School Boiling Tube Measured Value:', { size: 19, weight: 800, fill: '#38BDF8' });
  E('rect', { x: -310, y: -60, width: 520, height: 38, rx: 10, fill: '#0B2230', stroke: C.line, 'stroke-width': 2 }, crispPanel);
  const labBar = E('rect', { x: -310, y: -60, width: 10, height: 38, rx: 10, fill: '#38BDF8' }, crispPanel);
  T(crispPanel, 224, -33, '2.5 kJ/g', { size: 22, weight: 800, fill: '#38BDF8' });
  // Bar 2: Packet value (21 kJ/g)
  T(crispPanel, -310, 22, 'Crisp Packet True Energy Value:', { size: 19, weight: 800, fill: '#F5B731' });
  E('rect', { x: -310, y: 38, width: 520, height: 38, rx: 10, fill: '#0B2230', stroke: C.line, 'stroke-width': 2 }, crispPanel);
  const pktBar = E('rect', { x: -310, y: 38, width: 10, height: 38, rx: 10, fill: '#F5B731' }, crispPanel);
  T(crispPanel, 224, 65, '21 kJ/g', { size: 22, weight: 800, fill: '#FFE45C' });
  const gapChip = chip(crispPanel, 'NEARLY 90% OF THERMAL ENERGY ESCAPED!', { size: 20, fill: '#991B1B', stroke: '#FF6B6B', sw: 3, color: '#FECACA' });
  tr(gapChip, 0, 146);

  // 5. Two Causes of Inaccuracy ('loss')
  const lossPanel = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: '#EF4444', 'stroke-width': 4 }, lossPanel);
  T(lossPanel, 0, -180, 'WHY MEASURED VALUES ARE TOO LOW — QUOTE BOTH!', { size: 22.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Left cause: Heat loss to surroundings
  E('rect', { x: -328, y: -134, width: 312, height: 274, rx: 16, fill: 'rgba(249,115,22,0.14)', stroke: '#FB923C', 'stroke-width': 3 }, lossPanel);
  T(lossPanel, -172, -96, '1. HEAT LOST TO AIR', { size: 21, weight: 800, anchor: 'middle', fill: '#FB923C' });
  const lossHW = heatWaves(lossPanel, { n: 4, h: 64, spacing: 26, color: '#FB923C', width: 5 }); tr(lossHW, -172, 10);
  T(lossPanel, -172, 62, 'Thermal energy escapes to:\n• **Surrounding air** (convection)\n• **Glass boiling tube**\n• **Mounted needle**', { size: 17, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB, lh: 24 });
  // Right cause: Incomplete combustion
  E('rect', { x: 16, y: -134, width: 312, height: 274, rx: 16, fill: 'rgba(148,163,184,0.14)', stroke: '#CBD5E1', 'stroke-width': 3 }, lossPanel);
  T(lossPanel, 172, -96, '2. INCOMPLETE COMBUSTION', { size: 19.5, weight: 800, anchor: 'middle', fill: '#E2E8F0' });
  // Soot smudge cloud
  E('ellipse', { cx: 172, cy: -34, rx: 62, ry: 22, fill: '#0F172A', stroke: '#64748B', 'stroke-width': 3 }, lossPanel);
  T(lossPanel, 172, -28, 'BLACK SOOT (C)', { size: 15, weight: 800, anchor: 'middle', fill: '#94A3B8' });
  T(lossPanel, 172, 42, '• Food does not burn fully\n• Forms **black carbon soot**\n   on bottom of boiling tube\n• Unburned energy left behind', { size: 17, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB, lh: 24 });
  T(lossPanel, 0, 184, 'Exam tip: Always name **BOTH** heat loss AND incomplete combustion!', { size: 19, weight: 800, anchor: 'middle', fill: '#56D69B', boldFill: '#FFE45C', font: FB });

  // 6. Showpiece 3: School Lab Upgrades vs Bomb Calorimeter ('upgrade')
  const upPanel = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.emerald, 'stroke-width': 4 }, upPanel);
  T(upPanel, 0, -180, 'IMPROVING ACCURACY — LAB UPGRADES vs BOMB CALORIMETER', { size: 19.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const upCmp = sci11Compare(upPanel,
    { title: 'SCHOOL LAB UPGRADES', col: '#38BDF8', body: '• **Foil / mineral-wool draught shield** around boiling tube\n• **Lid** around thermometer\n• **Stir** before peak reading\n• **Repeat** for reliability (mean)' },
    { title: 'BOMB CALORIMETER', col: '#56D69B', body: '• Sealed steel chamber\n• Supplied with **pure O₂** (complete combustion!)\n• Insulated **water jacket**\n• Source of label energy factors' },
    { w: 676 });
  tr(upCmp, 0, 22);

  d.shot(0, { set: 'stage', cast: { joule: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('form') - 0.05, { set: 'stage', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('ex1') - 0.05, { set: 'stage', cast: { joule: { x: 205, y: 475, s: 0.96, mood: 'smug' } } })
    .shot(at('crisp') - 0.05, { conf: 'rohan', cast: { rohan: { x: 245, y: 455, s: 1.0, mood: 'shock' } } })
    .shot(at('loss') - 0.05, { set: 'stage', cast: { mole: { x: 205, y: 475, s: 0.96, mood: 'annoyed' } } })
    .shot(at('upgrade') - 0.05, { set: 'stage', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'happy' } } });

  d.pop(rigPanel, at('setup') + 0.05, end('setup') + 0.2, 780, 385);
  d.pop(formPanel, at('form') + 0.05, end('form') + 0.2, 780, 385);
  d.pop(ex1Panel, at('ex1') + 0.05, end('ex1') + 0.2, 780, 385);
  d.pop(crispPanel, at('crisp') + 0.05, end('crisp') + 0.2, 785, 385);
  d.pop(lossPanel, at('loss') + 0.05, end('loss') + 0.2, 780, 385);
  d.pop(upPanel, at('upgrade') + 0.05, end('upgrade') + 0.3, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('setup') && t <= end('setup') + 0.3) {
      const f = clamp((t - at('setup')) / Math.max(1, end('setup') - at('setup')));
      therm.set(0.2 + 0.72 * f);
      tr(flame, -200, 86, 1 + 0.08 * Math.sin(t * 14));
      hw.upd(t);
      setText(tempLbl, f > 0.65 ? 'Peak T₂!' : 'T₁ → T₂');
      mEls.forEach((el, i) => op(el, P(t, at('setup') + 0.1 + i * 1.4, 0.4, pop)));
    }
    if (t >= at('ex1') && t <= end('ex1') + 0.3) {
      const f = clamp((t - at('ex1')) / Math.max(1, end('ex1') - at('ex1')));
      ex1Panel.step(1 + f * 5.6);
    }
    if (t >= at('crisp') && t <= end('crisp') + 0.3) {
      attr(labBar, 'width', lerp(10, 62, P(t, at('crisp') + 0.2, 0.7)));
      attr(pktBar, 'width', lerp(10, 515, P(t, mid('crisp', 0.45), 0.85)));
    }
    if (t >= at('loss') && t <= end('loss') + 0.3) {
      lossHW.upd(t);
    }
  };
});
