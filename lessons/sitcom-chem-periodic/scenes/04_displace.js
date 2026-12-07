/* Scene 4: Halogen displacement & redox.
   SHOWPIECE 1: Animated 3x3 Halogen Displacement Test-Tube Matrix (Cl2/Br2/I2 x KCl/KBr/KI) lighting up
   the 3 reactions (orange-brown Br2, dark brown I2, dark brown I2) and stamping 6 x NO REACTION!
   SHOWPIECE 2: Animated Ionic Redox Electron Transfer (Cl2 + 2Br- -> 2Cl- + Br2, glowing 2e- leaping from 2Br-
   to Cl2 while K+ sits on the Spectator Bench, with OIL RIG badges) + Mystery-Tube puzzle + I2 Mr=254 mole check! */
scene('displace', S => {
  const { at, end, mid } = S;
  const d = sci11Director(S);

  d.add('room', sci11Room(d.bg));
  d.add('stage', sci11StageBg(d.bg));
  d.who('rohan'); d.who('dr_patel'); d.who('cell'); d.who('mole'); d.who('joule');

  // 1. Displacement rule intro ('rule')
  const cRule = sci11Card(d.fg,
    '**HALOGEN DISPLACEMENT RULE**\n• A **more reactive halogen** pushes out (displaces) a **less reactive halide ion** from aqueous salt solution\n• Reactivity order:  **F₂ (hazardous)  >  Cl₂  >  Br₂  >  I₂**\n• Less reactive halogen? → **NO REACTION!**',
    { w: 710, size: 23.5, tab: 'THE MUGGER RULE', tabCol: '#6D28D9', stroke: SCI11.violet, boldFill: '#FFE45C' });

  // 2. SHOWPIECE 1: 3x3 Displacement Matrix ('matrix1', 'matrix2')
  const matG = G(d.fg);
  E('rect', { x: -355, y: -232, width: 710, height: 464, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.gold, 'stroke-width': 4 }, matG);
  const matHead = T(matG, 0, -190, 'HALOGEN DISPLACEMENT 3×3 MATRIX — COLOUR CHANGES', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const colHdr = ['KCl(aq)', 'KBr(aq)', 'KI(aq)'];
  const rowHdr = ['+ Cl₂(aq)', '+ Br₂(aq)', '+ I₂(aq)'];
  const cx = [-108, 72, 252];
  const ry = [-96, 8, 112];

  colHdr.forEach((h, ci) => T(matG, cx[ci], -146, h, { size: 19, weight: 800, anchor: 'middle', fill: '#7DD3FC' }));
  rowHdr.forEach((h, ri) => {
    const col = ri === 0 ? '#BEF264' : (ri === 1 ? '#FB923C' : '#C084FC');
    T(matG, -270, ry[ri] + 8, h, { size: 20, weight: 800, anchor: 'middle', fill: col });
  });

  const cellsData = [
    // Row 0: + Cl2
    [
      { react: false, bg: 'rgba(51,65,85,0.55)', stroke: '#64748B', l1: 'No reaction', l2: '(same halogen)', tc: '#94A3B8' },
      { react: true,  bg: 'rgba(234,88,12,0.45)', stroke: '#FB923C', l1: 'Orange-brown', l2: 'Br₂ formed!', tc: '#FFEDD5' },
      { react: true,  bg: 'rgba(120,53,15,0.75)', stroke: '#F59E0B', l1: 'Dark brown',   l2: 'I₂ formed!',  tc: '#FEF3C7' },
    ],
    // Row 1: + Br2
    [
      { react: false, bg: 'rgba(127,29,29,0.45)', stroke: '#EF4444', l1: 'NO REACTION',  l2: 'Stays orange!', tc: '#FCA5A5' },
      { react: false, bg: 'rgba(51,65,85,0.55)', stroke: '#64748B', l1: 'No reaction',  l2: '(same halogen)', tc: '#94A3B8' },
      { react: true,  bg: 'rgba(120,53,15,0.75)', stroke: '#F59E0B', l1: 'Dark brown',   l2: 'I₂ formed!',  tc: '#FEF3C7' },
    ],
    // Row 2: + I2
    [
      { react: false, bg: 'rgba(51,65,85,0.55)', stroke: '#64748B', l1: 'No reaction', l2: 'I₂ weakest', tc: '#94A3B8' },
      { react: false, bg: 'rgba(51,65,85,0.55)', stroke: '#64748B', l1: 'No reaction', l2: 'I₂ weakest', tc: '#94A3B8' },
      { react: false, bg: 'rgba(51,65,85,0.55)', stroke: '#64748B', l1: 'No reaction', l2: '(same halogen)', tc: '#94A3B8' },
    ],
  ];

  const rowGroups = cellsData.map((row, ri) => {
    const rg = G(matG);
    row.forEach((cell, ci) => {
      const x = cx[ci], y = ry[ri];
      E('rect', { x: x - 80, y: y - 40, width: 160, height: 80, rx: 12, fill: cell.bg, stroke: cell.stroke, 'stroke-width': cell.react ? 3.5 : 2 }, rg);
      T(rg, x, y - 6, cell.l1, { size: 17.5, weight: 800, anchor: 'middle', fill: cell.tc });
      T(rg, x, y + 22, cell.l2, { size: 15.5, weight: 700, anchor: 'middle', fill: cell.react ? '#FFE45C' : '#CBD5E1', font: FB });
    });
    return rg;
  });
  const matFoot = T(matG, 0, 194, 'Cl₂ + 2KBr → 2KCl + Br₂ (orange-brown)  ·  Cl₂ + 2KI → 2KCl + I₂ (dark brown)', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  // 3. SHOWPIECE 2: Ionic Equations & Redox OIL RIG ('ionic', 'redox')
  const redG = G(d.fg);
  E('rect', { x: -355, y: -232, width: 710, height: 464, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.accent, 'stroke-width': 4 }, redG);
  const redHead = T(redG, 0, -190, 'IONIC EQUATIONS — SPECTATOR K⁺ ON THE BENCH!', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Layer A: Ionic Equations & Spectator Bench ('ionic')
  const ionLayer = G(redG);
  E('rect', { x: -326, y: -146, width: 652, height: 84, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: '#64748B', 'stroke-width': 2.5 }, ionLayer);
  T(ionLayer, 0, -112, 'Full:   Cl₂(aq) + 2K⁺ + 2Br⁻(aq)  →  2K⁺ + 2Cl⁻(aq) + Br₂(aq)', { size: 18, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  T(ionLayer, 0, -78, 'K⁺ is unchanged on BOTH sides → SPECTATOR ION (cancel!)', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });
  const kBench = chip(ionLayer, 'SPECTATOR BENCH:  K⁺ (cancelled)', { size: 18, fill: '#334155', stroke: '#94A3B8', sw: 2.5, color: '#E2E8F0' });
  tr(kBench, 0, -24);

  E('rect', { x: -326, y: 18, width: 652, height: 158, rx: 16, fill: 'rgba(20,184,166,0.16)', stroke: '#2DD4BF', 'stroke-width': 3 }, ionLayer);
  T(ionLayer, 0, 56, 'IONIC EQUATIONS (Keep (aq) state symbols!)', { size: 19, weight: 800, anchor: 'middle', fill: '#5EEAD4' });
  T(ionLayer, 0, 102, '**Cl₂(aq) + 2Br⁻(aq)  →  2Cl⁻(aq) + Br₂(aq)**', { size: 22.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });
  T(ionLayer, 0, 148, '**Br₂(aq) + 2I⁻(aq)   →  2Br⁻(aq) + I₂(aq)**', { size: 22.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B' });

  // Layer B: Animated Electron Transfer OIL RIG ('redox')
  const oilLayer = G(redG);
  // Left reactant: Cl2 -> 2Cl- (REDUCED)
  E('rect', { x: -326, y: -140, width: 280, height: 175, rx: 16, fill: 'rgba(56,189,248,0.16)', stroke: '#38BDF8', 'stroke-width': 3 }, oilLayer);
  T(oilLayer, -186, -104, 'CHLORINE (Cl₂)', { size: 20, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(oilLayer, -186, -64, 'Cl₂ + 2e⁻ → 2Cl⁻', { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(oilLayer, -186, -24, 'GAINS electrons', { size: 18, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });
  const redChip = chip(oilLayer, 'REDUCED (RIG)', { size: 18, fill: '#0369A1', stroke: '#7DD3FC', sw: 2.5, color: '#FFFFFF' });
  tr(redChip, -186, 8);

  // Right reactant: 2Br- -> Br2 (OXIDISED)
  E('rect', { x: 46, y: -140, width: 280, height: 175, rx: 16, fill: 'rgba(234,88,12,0.2)', stroke: '#FB923C', 'stroke-width': 3 }, oilLayer);
  T(oilLayer, 186, -104, 'BROMIDE IONS (2Br⁻)', { size: 20, weight: 800, anchor: 'middle', fill: '#FDBA74' });
  T(oilLayer, 186, -64, '2Br⁻ → Br₂ + 2e⁻', { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(oilLayer, 186, -24, 'LOSES electrons', { size: 18, weight: 700, anchor: 'middle', fill: '#FFEDD5', font: FB });
  const oxChip = chip(oilLayer, 'OXIDISED (OIL)', { size: 18, fill: '#9A3412', stroke: '#FDBA74', sw: 2.5, color: '#FFFFFF' });
  tr(oxChip, 186, 8);

  // Animated electron transfer bolt flying right -> left (2Br- -> Cl2)
  E('path', { d: 'M42,-64 Q0,-108 -42,-64', fill: 'none', stroke: '#FFE45C', 'stroke-width': 3.5, 'stroke-dasharray': '6 5' }, oilLayer);
  const eDot = G(oilLayer);
  E('circle', { r: 17, fill: '#FFE45C', stroke: '#0F172A', 'stroke-width': 2.5 }, eDot);
  T(eDot, 0, 6, '2e⁻', { size: 14, weight: 800, anchor: 'middle', fill: '#0F172A' });

  // Bottom OIL RIG key bar
  E('rect', { x: -332, y: 66, width: 664, height: 124, rx: 16, fill: 'rgba(245,183,49,0.14)', stroke: '#F5B731', 'stroke-width': 3 }, oilLayer);
  T(oilLayer, 0, 108, '**OIL RIG**  —  REDOX = OXIDATION + REDUCTION TOGETHER!', { size: 19.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });
  T(oilLayer, 0, 148, '**O**xidation **I**s **L**oss of e⁻ (2Br⁻ → Br₂)  ·  **R**eduction **I**s **G**ain of e⁻ (Cl₂ → 2Cl⁻)', { size: 15.5, weight: 700, anchor: 'middle', fill: '#BAE6FD', boldFill: '#56D69B', font: FB });

  // 4. Mystery-tube exam puzzle ('puzzle')
  const puzCard = sci11Steps(d.fg, 'MYSTERY TUBES: IDENTIFY KCl, KBr & KI', [
    ['STEP 1', 'Add **Br₂(aq)** → tube turning **dark brown** is **KI**!'],
    ['STEP 2', 'Add **Cl₂(aq)** to rest → **orange-brown** is **KBr**!'],
    ['STEP 3', '**KCl** shows no change (cannot confirm by no change!)'],
    ['CONFIRM', 'Add **acidified AgNO₃** → **white precipitate** proves Cl⁻!'],
  ], { w: 715, stroke: SCI11.gold });

  // 5. Mole trap calculation ('molecalc')
  const calcCard = sci11Steps(d.fg, 'DIATOMIC I₂ MOLE TRAP (Mr = 2 × 127 = 254!)', [
    ['EQUATION', '**Cl₂(aq) + 2I⁻(aq) → 2Cl⁻(aq) + I₂(aq)**'],
    ['RATIO',    '1 : 1  →  0.020 mol Cl₂ gives **0.020 mol I₂**'],
    ['Mr TRAP',  'Iodine is **I₂** (NOT I!)  →  **Mr = 2 × 127 = 254**'],
    ['MASS',     'Mass = 0.020 × 254 = **5.08 g** of iodine!'],
  ], { w: 715, stroke: SCI11.emerald });

  d.shot(0, { set: 'room', cast: { mole: { x: 205, y: 475, s: 0.96, mood: 'smug' } } })
    .shot(at('matrix1') - 0.05, { set: 'stage', cast: { rohan: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('matrix2') - 0.05, { set: 'stage', cast: { mole: { x: 205, y: 475, s: 0.96, mood: 'annoyed' } } })
    .shot(at('ionic') - 0.05, { set: 'stage', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('redox') - 0.05, { set: 'stage', cast: { joule: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('puzzle') - 0.05, { conf: 'rohan', cast: { rohan: { x: 245, y: 455, s: 1.0, mood: 'happy' } } })
    .shot(at('molecalc') - 0.05, { conf: 'cell', cast: { cell: { x: 245, y: 440, s: 1.0, mood: 'smug' } } });

  d.pop(cRule, at('rule') + 0.05, end('rule') + 0.2, 780, 365);
  d.pop(matG, at('matrix1') + 0.05, end('matrix2') + 0.2, 780, 385);
  d.pop(redG, at('ionic') + 0.05, end('redox') + 0.2, 780, 385);
  d.pop(puzCard, at('puzzle') + 0.05, end('puzzle') + 0.2, 785, 385);
  d.pop(calcCard, at('molecalc') + 0.05, end('molecalc') + 0.3, 785, 385);

  return t => {
    d.upd(t);
    if (t >= at('matrix1') && t <= end('matrix2') + 0.3) {
      const isM2 = t >= at('matrix2') - 0.05;
      op(rowGroups[0], P(t, at('matrix1') + 0.08, 0.35));
      op(rowGroups[1], isM2 ? P(t, at('matrix2') + 0.06, 0.35) : 0.12);
      op(rowGroups[2], isM2 ? P(t, mid('matrix2', 0.65), 0.35) : 0.12);
      setText(matFoot, isM2
        ? 'Br₂ + KCl → NO REACTION (stays orange!)  ·  Br₂ + 2KI → 2KBr + I₂ (dark brown)'
        : 'Cl₂ + 2KBr → 2KCl + Br₂ (orange-brown)  ·  Cl₂ + 2KI → 2KCl + I₂ (dark brown)');
    }
    if (t >= at('ionic') && t <= end('redox') + 0.3) {
      const isRed = t >= at('redox') - 0.05;
      op(ionLayer, isRed ? 0 : 1);
      op(oilLayer, isRed ? P(t, at('redox') + 0.05, 0.35) : 0);
      setText(redHead, isRed ? 'DISPLACEMENT IS REDOX — FOLLOW THE 2e⁻ (OIL RIG)!' : 'IONIC EQUATIONS — SPECTATOR K⁺ ON THE BENCH!');
      if (isRed) {
        const f = S.reduce ? 0.5 : ((t - at('redox')) * 0.65) % 1;
        const ex = lerp(42, -42, f);
        const ey = -64 - Math.sin(f * Math.PI) * 34;
        tr(eDot, ex, ey);
      }
    }
    if (t >= at('puzzle') && t <= end('puzzle') + 0.3) {
      const f = clamp((t - at('puzzle')) / Math.max(1, end('puzzle') - at('puzzle')));
      puzCard.step(1 + f * 4.5);
    }
    if (t >= at('molecalc')) {
      const f = clamp((t - at('molecalc')) / Math.max(1, end('molecalc') - at('molecalc')));
      calcCard.step(1 + f * 4.5);
    }
  };
});
