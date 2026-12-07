/* Scene 2: Strong vs weak & concentration.
   Strength definition -> SHOWPIECE: Dual Strong-vs-Weak Ionisation Beakers (HCl -> 100% vs CH3COOH <=> ~0.4%) ->
   SHOWPIECE: 2x2 Strength-vs-Concentration Matrix -> Equal 1.0 mol/dm3 pH Showdown ->
   Joule's Live Conductivity Circuit & Bulb Rig -> Dual Magnesium-Ribbon Effervescence Test Tubes. */
scene('strength', S => {
  const { at, end, mid } = S;
  const d = sci11Director(S);

  d.add('room', sci11Room(d.bg));
  d.add('stage', sci11StageBg(d.bg));
  d.who('rohan'); d.who('dr_patel'); d.who('mole'); d.who('joule');

  // 1. Strength Definition ('strdef')
  const cDef = sci11Card(d.fg,
    '**ACID STRENGTH = DEGREE OF DISSOCIATION (IONISATION)**\n• The **fraction** of acid molecules that split into ions in water.\n• NOT how corrosive it is — and **NOT** its concentration (**mol/dm³**)!',
    { w: 710, size: 24, tab: 'STRENGTH ≠ CONCENTRATION', tabCol: '#0F766E', stroke: SCI11.accent, boldFill: '#FFE45C' });

  // 2. SHOWPIECE: Dual Strong-vs-Weak Ionisation Beakers ('strongbk' + 'weakbk')
  const ionPanel = G(d.fg);
  E('rect', { x: -358, y: -232, width: 716, height: 464, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.gold, 'stroke-width': 4 }, ionPanel);
  T(ionPanel, 0, -190, 'STRONG vs WEAK ACIDS — IONISATION BEAKERS', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left: Strong Acid Beaker
  const strongG = G(ionPanel);
  E('rect', { x: -334, y: -158, width: 320, height: 370, rx: 18, fill: 'rgba(127,29,29,0.28)', stroke: '#FF6B6B', 'stroke-width': 3 }, strongG);
  T(strongG, -174, -124, 'STRONG ACID (100% SPLIT)', { size: 19, weight: 800, anchor: 'middle', fill: '#FF6B6B' });
  T(strongG, -174, -96, 'HCl(aq) → H⁺(aq) + Cl⁻(aq)', { size: 18, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  const bkStr = beaker(strongG, 180, 178, { level: 0.78, liquid: '#EF4444', opacity: 0.22, marks: false });
  tr(bkStr, -174, 18);
  const strIons = [];
  const sPts = [[-224, -18, 'H⁺', '#FF6B6B'], [-180, -34, 'Cl⁻', '#56D69B'], [-126, -12, 'H⁺', '#FF6B6B'],
    [-218, 42, 'Cl⁻', '#56D69B'], [-170, 26, 'H⁺', '#FF6B6B'], [-120, 48, 'Cl⁻', '#56D69B'],
    [-200, 82, 'H⁺', '#FF6B6B'], [-144, 80, 'Cl⁻', '#56D69B']];
  sPts.forEach(([ix, iy, lbl, col], idx) => {
    const ig = G(strongG);
    E('circle', { r: 16, fill: ball(col, '#1E293B'), stroke: '#FFFFFF', 'stroke-width': 2 }, ig);
    T(ig, 0, 5.5, lbl, { size: 13.5, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    tr(ig, ix, iy);
    strIons.push({ g: ig, x: ix, y: iy, ph: idx * 0.9 });
  });
  const strChip = chip(strongG, 'ONE-WAY →  (HCl · H₂SO₄ · HNO₃)', { size: 15.5, fill: '#991B1B', stroke: '#FF6B6B', sw: 2, color: '#FFFFFF' });
  tr(strChip, -174, 152);
  T(strongG, -174, 194, 'Completely dissociated into free ions!', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FECACA', font: FB });

  // Right: Weak Acid Beaker
  const weakG = G(ionPanel);
  E('rect', { x: 14, y: -158, width: 320, height: 370, rx: 18, fill: 'rgba(12,74,110,0.34)', stroke: '#38BDF8', 'stroke-width': 3 }, weakG);
  T(weakG, 174, -124, 'WEAK ACID (~0.4% SPLIT)', { size: 19, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(weakG, 174, -96, 'CH₃COOH ⇌ CH₃COO⁻ + H⁺', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  const bkWk = beaker(weakG, 180, 178, { level: 0.78, liquid: '#38BDF8', opacity: 0.22, marks: false });
  tr(bkWk, 174, 18);
  const wkMols = [];
  // 5 intact bonded HA molecules + 1 dissociated H+ / A- pair
  [[132, -24], [202, -28], [134, 34], [210, 32], [170, 78]].forEach(([mx, my], idx) => {
    const mg = G(weakG);
    E('rect', { x: -24, y: -13, width: 48, height: 26, rx: 13, fill: '#334155', stroke: '#94A3B8', 'stroke-width': 2.5 }, mg);
    T(mg, 0, 5, 'HA', { size: 14, weight: 800, anchor: 'middle', fill: '#E2E8F0' });
    tr(mg, mx, my);
    wkMols.push({ g: mg, x: mx, y: my, ph: idx * 1.1 });
  });
  const wkH = G(weakG);
  E('circle', { r: 14, fill: ball('#FF6B6B', '#991B1B'), stroke: '#FFFFFF', 'stroke-width': 2 }, wkH);
  T(wkH, 0, 5, 'H⁺', { size: 12.5, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  tr(wkH, 166, 8);
  const wkA = G(weakG);
  E('circle', { r: 14, fill: ball('#A78BFA', '#5B21B6'), stroke: '#FFFFFF', 'stroke-width': 2 }, wkA);
  T(wkA, 0, 5, 'A⁻', { size: 12.5, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  tr(wkA, 224, 78);
  const wkChip = chip(weakG, 'REVERSIBLE ⇌  (CH₃COOH · H₂CO₃)', { size: 15.5, fill: '#0369A1', stroke: '#38BDF8', sw: 2, color: '#FFFFFF' });
  tr(wkChip, 174, 152);
  T(weakG, 174, 194, 'Equilibrium lies left — mostly intact!', { size: 15.5, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });

  // 3. SHOWPIECE: 2x2 Strength-vs-Concentration Matrix ('grid')
  const gridPanel = G(d.fg);
  E('rect', { x: -358, y: -228, width: 716, height: 456, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.accent, 'stroke-width': 4 }, gridPanel);
  T(gridPanel, 0, -186, '2×2 MATRIX: STRENGTH vs CONCENTRATION (mol/dm³)', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(gridPanel, -125, -150, 'STRONG (100% ionised)', { size: 18, weight: 800, anchor: 'middle', fill: '#FF6B6B' });
  T(gridPanel, 185, -150, 'WEAK (partially ionised)', { size: 18, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(gridPanel, -315, -52, 'CONC.\nHigh\nmol/dm³', { size: 16, weight: 800, anchor: 'middle', fill: '#FFE45C', lh: 21 });
  T(gridPanel, -315, 112, 'DILUTE\nLow\nmol/dm³', { size: 16, weight: 800, anchor: 'middle', fill: '#94A3B8', lh: 21 });
  const cells22 = [
    { x: -265, y: -132, w: 280, h: 152, title: 'CONC. STRONG', sub: 'Many moles, all split\n(e.g. 2 mol/dm³ HCl)', col: '#EF4444', dots: 12, split: true },
    { x: 45, y: -132, w: 280, h: 152, title: 'CONC. WEAK ★', sub: 'Many moles, few split!\n(glacial CH₃COOH)', col: '#F59E0B', dots: 12, split: false },
    { x: -265, y: 40, w: 280, h: 152, title: 'DILUTE STRONG ★', sub: 'Few moles, ALL split!\n(0.01 mol/dm³ HCl)', col: '#2DD4BF', dots: 4, split: true },
    { x: 45, y: 40, w: 280, h: 152, title: 'DILUTE WEAK', sub: 'Few moles, tiny split\n(dilute vinegar)', col: '#38BDF8', dots: 4, split: false },
  ];
  const r22 = rng(23);
  cells22.forEach(c => {
    const cg = G(gridPanel);
    E('rect', { x: c.x, y: c.y, width: c.w, height: c.h, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: c.col, 'stroke-width': 3 }, cg);
    T(cg, c.x + 14, c.y + 30, c.title, { size: 18, weight: 800, fill: c.col });
    T(cg, c.x + 14, c.y + 62, c.sub, { size: 15, weight: 700, fill: '#F8FAFC', font: FB, lh: 22 });
    // Mini visual ion box on the right of each quadrant
    const bx = c.x + 190, by = c.y + 28;
    E('rect', { x: bx, y: by, width: 76, height: 102, rx: 8, fill: 'rgba(15,23,42,0.85)', stroke: '#64748B', 'stroke-width': 2 }, cg);
    for (let k = 0; k < c.dots; k++) {
      const dx = bx + 14 + (k % 3) * 24 + (r22() - 0.5) * 4;
      const dy = by + 16 + Math.floor(k / 3) * 22;
      if (c.split || k === 0) {
        E('circle', { cx: dx, cy: dy, r: 6.5, fill: k % 2 === 0 ? '#FF6B6B' : '#56D69B' }, cg);
      } else {
        E('rect', { x: dx - 7, y: dy - 4.5, width: 14, height: 9, rx: 4.5, fill: '#94A3B8' }, cg);
      }
    }
  });

  // 4. Equal 1.0 mol/dm3 pH Showdown ('equalc')
  const eqComp = sci11Compare(d.fg,
    { title: '1.0 mol/dm³ HCl (STRONG)', col: '#FF6B6B', body: '100% dissociated:\n**[H⁺] ≈ 1.0 mol/dm³**\n\n**pH ≈ 0**\n(Lower pH = more H⁺!)' },
    { title: '1.0 mol/dm³ CH₃COOH (WEAK)', col: '#38BDF8', body: 'Only ~0.4% dissociated:\n**[H⁺] ≈ 0.004 mol/dm³**\n\n**pH ≈ 2.4**\n(Same conc, HIGHER pH!)' },
    { w: 726 });

  // 5. Joule's Live Conductivity Circuit & Bulb Rig ('cond')
  const condPanel = G(d.fg);
  E('rect', { x: -358, y: -215, width: 716, height: 430, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.gold, 'stroke-width': 4 }, condPanel);
  T(condPanel, 0, -172, 'CONDUCTIVITY TEST (0.1 mol/dm³ — FREE MOBILE IONS)', { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Left circuit: HCl bright bulb
  E('rect', { x: -330, y: -140, width: 314, height: 326, rx: 16, fill: 'rgba(20,83,45,0.28)', stroke: '#56D69B', 'stroke-width': 3 }, condPanel);
  T(condPanel, -173, -106, '0.1 mol/dm³ HCl', { size: 22, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const wL = wire(condPanel, [[-250, -35], [-96, -35], [-96, 55], [-250, 55], [-250, -35]], { spacing: 36, dotColor: '#FFE45C' });
  const bL = bulbSym(condPanel); tr(bL, -173, -35); bL.set(1);
  const bkCondL = beaker(condPanel, 108, 72, { level: 0.72, liquid: '#EF4444', opacity: 0.35, marks: false }); tr(bkCondL, -173, 55);
  T(condPanel, -173, 128, 'BRIGHT BULB', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(condPanel, -173, 160, 'Many free H⁺ & Cl⁻ ions!', { size: 16.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });

  // Right circuit: CH3COOH dim bulb
  E('rect', { x: 16, y: -140, width: 314, height: 326, rx: 16, fill: 'rgba(30,41,59,0.55)', stroke: '#64748B', 'stroke-width': 3 }, condPanel);
  T(condPanel, 173, -106, '0.1 mol/dm³ CH₃COOH', { size: 20, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  const wR = wire(condPanel, [[96, -35], [250, -35], [250, 55], [96, 55], [96, -35]], { spacing: 68, dotColor: '#94A3B8' });
  const bR = bulbSym(condPanel); tr(bR, 173, -35); bR.set(0.18);
  const bkCondR = beaker(condPanel, 108, 72, { level: 0.72, liquid: '#38BDF8', opacity: 0.3, marks: false }); tr(bkCondR, 173, 55);
  T(condPanel, 173, 128, 'DIM BULB', { size: 21, weight: 800, anchor: 'middle', fill: '#94A3B8' });
  T(condPanel, 173, 160, 'Far fewer free ions!', { size: 16.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // 6. Magnesium-Ribbon Effervescence Trap ('mgtrap')
  const mgPanel = G(d.fg);
  E('rect', { x: -358, y: -222, width: 716, height: 444, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.gold, 'stroke-width': 4 }, mgPanel);
  T(mgPanel, 0, -178, 'MAGNESIUM RIBBON TRAP — RATE vs TOTAL MASS', { size: 21.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const ttStr = testTube(mgPanel, 58, 186, { level: 0.68, liquid: '#FB7185', opacity: 0.45 }); tr(ttStr, -175, -24);
  const bubFast = bubbles(mgPanel, -196, -86, 42, 130, { n: 16, r: 5.5, speed: 0.9, seed: 31 });
  E('rect', { x: -190, y: 42, width: 30, height: 8, rx: 3, fill: '#CBD5E1' }, mgPanel);
  T(mgPanel, -175, -132, 'HCl + Mg', { size: 20, weight: 800, anchor: 'middle', fill: '#FF6B6B' });
  T(mgPanel, -175, 98, 'VIGOROUS FIZZING (FASTER)', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FCA5A5' });

  const ttWk = testTube(mgPanel, 58, 186, { level: 0.68, liquid: '#38BDF8', opacity: 0.45 }); tr(ttWk, 175, -24);
  const bubSlow = bubbles(mgPanel, 154, -86, 42, 130, { n: 5, r: 4.5, speed: 0.28, seed: 47 });
  E('rect', { x: 160, y: 42, width: 30, height: 8, rx: 3, fill: '#CBD5E1' }, mgPanel);
  T(mgPanel, 175, -132, 'CH₃COOH + Mg', { size: 20, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(mgPanel, 175, 98, 'SLOWER FIZZING AT START', { size: 16.5, weight: 800, anchor: 'middle', fill: '#BAE6FD' });

  const mgTruth = chip(mgPanel, 'EQUAL MOLES → SAME TOTAL MASS OF Mg REACTS!', { size: 19, fill: '#14532D', stroke: '#56D69B', sw: 3, color: '#FFFFFF' });
  tr(mgTruth, 0, 166);

  d.shot(0, { set: 'room', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('strongbk') - 0.05, { set: 'stage', cast: { mole: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('weakbk') - 0.05, { set: 'stage', cast: { mole: { x: 205, y: 475, s: 0.96, mood: 'smug' } } })
    .shot(at('grid') - 0.05, { set: 'stage', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'deadpan' } } })
    .shot(at('equalc') - 0.05, { conf: 'rohan', cast: { rohan: { x: 240, y: 455, s: 1.0, mood: 'happy' } } })
    .shot(at('cond') - 0.05, { set: 'stage', cast: { joule: { x: 205, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('mgtrap') - 0.05, { set: 'stage', cast: { mole: { x: 205, y: 475, s: 0.96, mood: 'annoyed' } } });

  d.pop(cDef, at('strdef') + 0.06, end('strdef') + 0.2, 780, 365);
  d.pop(ionPanel, at('strongbk') + 0.05, end('weakbk') + 0.25, 780, 382);
  d.pop(gridPanel, at('grid') + 0.05, end('grid') + 0.2, 780, 380);
  d.pop(eqComp, at('equalc') + 0.06, end('equalc') + 0.2, 785, 375);
  d.pop(condPanel, at('cond') + 0.05, end('cond') + 0.2, 780, 378);
  d.pop(mgPanel, at('mgtrap') + 0.05, end('mgtrap') + 0.3, 780, 380);

  return t => {
    d.upd(t);
    if (t >= at('strongbk') - 0.05 && t <= end('weakbk') + 0.35) {
      const onWeak = t >= at('weakbk') - 0.05;
      op(strongG, onWeak ? 0.55 : 1);
      op(weakG, onWeak ? 1 : 0.3);
      strIons.forEach(p => tr(p.g, p.x + Math.sin(t * 2.1 + p.ph) * 5, p.y + Math.cos(t * 1.8 + p.ph) * 4));
      wkMols.forEach(m => tr(m.g, m.x + Math.sin(t * 1.4 + m.ph) * 4, m.y + Math.cos(t * 1.3 + m.ph) * 3));
      tr(wkH, 166 + Math.sin(t * 2.4) * 6, 8 + Math.cos(t * 2.0) * 5);
      tr(wkA, 224 + Math.cos(t * 2.1) * 5, 78 + Math.sin(t * 1.9) * 5);
    }
    if (t >= at('cond') && t <= end('cond') + 0.3) {
      wL.upd(t, 95);
      wR.upd(t, 22);
      bL.set(0.85 + 0.15 * wave(t, 1.1));
    }
    if (t >= at('mgtrap') && t <= end('mgtrap') + 0.35) {
      bubFast.upd(t, 1);
      bubSlow.upd(t, 1);
      op(mgTruth, P(t, mid('mgtrap', 0.45), 0.35, pop));
    }
  };
});
