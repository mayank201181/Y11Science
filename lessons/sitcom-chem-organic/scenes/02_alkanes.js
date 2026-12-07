/* Scene 2: Homologous series, alkanes & isomers.
   Homologous series 4-step card -> Carbon stems & suffixes board -> Saturated alkanes displayed formulae ->
   SHOWPIECE: C4H10 Structural Isomer Builder (Butane vs 2-methylpropane + position isomers) ->
   Complete vs Incomplete Combustion -> Carbon monoxide haemoglobin alert -> UV-light substitution chamber. */
scene('alkanes', S => {
  const { at, end, mid } = S;
  const d = sci11Director(S);

  d.add('stage', sci11StageBg(d.bg));
  d.who('rohan'); d.who('dr_patel'); d.who('mole'); d.who('joule'); d.who('cell');

  // 1. Homologous series 4 traits ('homol')
  const homolSteps = sci11Steps(d.fg, 'HOMOLOGOUS SERIES — FOUR DEFINING TRAITS', [
    ['FORMULA', 'Same **general formula** (e.g. CₙH₂ₙ₊₂ for alkanes)'],
    ['GROUP', 'Same **functional group** → **similar chemical props**'],
    ['TREND', '**Gradual trend** in physical properties (≠ identical!)'],
    ['STEP', 'Each member differs from the next by **–CH₂–**'],
  ], { w: 726, stroke: SCI11.accent });

  // 2. Carbon stems + suffixes board ('stems')
  const stemPanel = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.gold, 'stroke-width': 4 }, stemPanel);
  T(stemPanel, 0, -172, 'ORGANIC NAMING = CARBON STEM + SERIES SUFFIX', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const STEMS = [
    ['1 C', 'meth-', '#38BDF8'], ['2 C', 'eth-', '#2DD4BF'], ['3 C', 'prop-', '#56D69B'],
    ['4 C', 'but-', '#FDE047'], ['5 C', 'pent-', '#FB923C'], ['6 C', 'hex-', '#F472B6'],
  ];
  const stemBoxes = STEMS.map(([num, st, col], i) => {
    const colI = i % 3, rowI = Math.floor(i / 3);
    const cx = -215 + colI * 215, cy = -94 + rowI * 84;
    const bg = G(stemPanel); tr(bg, cx, cy);
    E('rect', { x: -94, y: -32, width: 188, height: 64, rx: 12, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 3 }, bg);
    T(bg, -44, 8, num, { size: 22, weight: 800, anchor: 'middle', fill: col });
    T(bg, 30, 8, st, { size: 24, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    return bg;
  });
  T(stemPanel, 0, 62, 'SERIES SUFFIXES (FUNCTIONAL GROUP)', { size: 17.5, weight: 800, anchor: 'middle', fill: '#BAE6FD' });
  const SUFS = [
    ['-ane', 'Alkane', '#38BDF8', -245],
    ['-ene', 'Alkene', '#56D69B', -82],
    ['-ol', 'Alcohol', '#C084FC', 82],
    ['-oic acid', 'Carboxylic', '#FB923C', 245],
  ];
  SUFS.forEach(([sf, nm, col, cx]) => {
    E('rect', { x: cx - 74, y: 80, width: 148, height: 84, rx: 12, fill: 'rgba(15,23,42,0.9)', stroke: col, 'stroke-width': 2.5 }, stemPanel);
    T(stemPanel, cx, 114, sf, { size: 21, weight: 800, anchor: 'middle', fill: col });
    T(stemPanel, cx, 146, nm, { size: 16.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  });
  T(stemPanel, 0, 194, 'Example: prop- (3 C) + -ane = propane (C₃H₈)!', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  // 3. Saturated alkanes displayed formulae ('alkanedef')
  const alkPanel = G(d.fg);
  E('rect', { x: -355, y: -222, width: 710, height: 444, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.sky, 'stroke-width': 4 }, alkPanel);
  T(alkPanel, 0, -178, 'ALKANES (CₙH₂ₙ₊₂) · SATURATED (SINGLE C–C BONDS ONLY)', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Helper to draw a C or H atom with symbol
  const drawC = (p, x, y, r) => { E('circle', { cx: x, cy: y, r: r || 16, fill: ball('#38BDF8', '#0284C7'), stroke: '#BAE6FD', 'stroke-width': 2 }, p); T(p, x, y + 6, 'C', { size: 17, weight: 800, anchor: 'middle', fill: '#0F172A' }); };
  const drawH = (p, x, y, r) => { E('circle', { cx: x, cy: y, r: r || 12, fill: ball('#56D69B', '#15803D'), stroke: '#BBF7D0', 'stroke-width': 1.5 }, p); T(p, x, y + 4.5, 'H', { size: 13.5, weight: 800, anchor: 'middle', fill: '#0F172A' }); };
  // Methane (left)
  E('rect', { x: -325, y: -145, width: 266, height: 220, rx: 14, fill: 'rgba(255,255,255,0.04)', stroke: '#38BDF8', 'stroke-width': 2.5 }, alkPanel);
  T(alkPanel, -192, -114, 'Methane · CH₄', { size: 19, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  E('line', { x1: -192, y1: -80, x2: -192, y2: 32, stroke: '#F8FAFC', 'stroke-width': 3.5 }, alkPanel);
  E('line', { x1: -248, y1: -24, x2: -136, y2: -24, stroke: '#F8FAFC', 'stroke-width': 3.5 }, alkPanel);
  drawC(alkPanel, -192, -24, 16);
  drawH(alkPanel, -192, -80); drawH(alkPanel, -192, 32); drawH(alkPanel, -248, -24); drawH(alkPanel, -136, -24);
  // Ethane (right)
  E('rect', { x: -34, y: -145, width: 358, height: 220, rx: 14, fill: 'rgba(255,255,255,0.04)', stroke: '#2DD4BF', 'stroke-width': 2.5 }, alkPanel);
  T(alkPanel, 145, -114, 'Ethane · C₂H₆ (Displayed Formula)', { size: 19, weight: 800, anchor: 'middle', fill: '#2DD4BF' });
  E('line', { x1: 52, y1: -24, x2: 238, y2: -24, stroke: '#F8FAFC', 'stroke-width': 3.5 }, alkPanel);
  [104, 186].forEach(cx => E('line', { x1: cx, y1: -80, x2: cx, y2: 32, stroke: '#F8FAFC', 'stroke-width': 3.5 }, alkPanel));
  drawC(alkPanel, 104, -24, 16); drawC(alkPanel, 186, -24, 16);
  drawH(alkPanel, 52, -24); drawH(alkPanel, 238, -24);
  [104, 186].forEach(cx => { drawH(alkPanel, cx, -80); drawH(alkPanel, cx, 32); });
  // Bottom strip: first 4 alkanes + displayed bond rule
  E('rect', { x: -325, y: 94, width: 650, height: 108, rx: 14, fill: 'rgba(15,23,42,0.92)', stroke: SCI11.gold, 'stroke-width': 2.5 }, alkPanel);
  T(alkPanel, 0, 128, 'CH₄ (methane) · C₂H₆ (ethane) · C₃H₈ (propane) · C₄H₁₀ (butane)', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(alkPanel, 0, 162, 'Displayed formula draws EVERY atom & EVERY bond!', { size: 17.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(alkPanel, 0, 188, 'Bond check: each Carbon = 4 bonds · each Hydrogen = 1 bond!', { size: 17, weight: 700, anchor: 'middle', fill: '#56D69B', font: FB });

  // 4. SHOWPIECE: C4H10 Structural Isomer Builder ('isomers' + 'posiso')
  const isoPanel = G(d.fg);
  E('rect', { x: -358, y: -232, width: 716, height: 464, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.gold, 'stroke-width': 4 }, isoPanel);
  const isoTitle = T(isoPanel, 0, -188, 'STRUCTURAL ISOMERS OF C₄H₁₀ — SAME FORMULA, DIFFERENT SHAPE!', { size: 19.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left: Straight-chain Butane (-0.5 °C)
  E('rect', { x: -332, y: -156, width: 318, height: 248, rx: 16, fill: 'rgba(14,116,144,0.22)', stroke: '#38BDF8', 'stroke-width': 3 }, isoPanel);
  T(isoPanel, -173, -124, 'Butane (straight chain)', { size: 19, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  const butChain = G(isoPanel); tr(butChain, -173, -38);
  E('line', { x1: -102, y1: 0, x2: 102, y2: 0, stroke: '#F8FAFC', 'stroke-width': 4.5 }, butChain);
  [-102, -34, 34, 102].forEach(cx => drawC(butChain, cx, 0, 16));
  T(isoPanel, -173, 18, 'CH₃–CH₂–CH₂–CH₃', { size: 17, weight: 800, anchor: 'middle', fill: '#BAE6FD', font: FB });
  const bpBut = chip(isoPanel, 'bp = −0.5 °C (packs closer)', { size: 16, fill: '#0C4A6E', stroke: '#38BDF8', sw: 2, color: '#FFFFFF' });
  tr(bpBut, -173, 62);

  // Right: Branched 2-methylpropane (-12 °C)
  E('rect', { x: 14, y: -156, width: 318, height: 248, rx: 16, fill: 'rgba(109,40,217,0.24)', stroke: '#C084FC', 'stroke-width': 3 }, isoPanel);
  T(isoPanel, 173, -124, '2-methylpropane (branched)', { size: 19, weight: 800, anchor: 'middle', fill: '#C084FC' });
  const brChain = G(isoPanel); tr(brChain, 173, -14);
  E('line', { x1: -68, y1: 0, x2: 68, y2: 0, stroke: '#F8FAFC', 'stroke-width': 4.5 }, brChain);
  const brStem = E('line', { x1: 0, y1: 0, x2: 0, y2: -62, stroke: '#FFE45C', 'stroke-width': 4.5 }, brChain);
  [-68, 0, 68].forEach(cx => drawC(brChain, cx, 0, 16));
  const brC = G(brChain); drawC(brC, 0, -62, 16);
  T(isoPanel, 173, 24, 'CH₃ branch on middle C', { size: 16.5, weight: 800, anchor: 'middle', fill: '#E9D5FF', font: FB });
  const bpIso = chip(isoPanel, 'bp = −12 °C (weaker forces!)', { size: 16, fill: '#4C1D95', stroke: '#C084FC', sw: 2, color: '#FFE45C' });
  tr(bpIso, 173, 62);

  // Dynamic footer (switches on posiso)
  E('rect', { x: -332, y: 112, width: 664, height: 100, rx: 14, fill: 'rgba(20,83,45,0.52)', stroke: '#56D69B', 'stroke-width': 2.5 }, isoPanel);
  const isoFoot1 = T(isoPanel, 0, 148, 'Compact branched chains cannot pack closely → WEAKER dispersion forces!', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  const isoFoot2 = T(isoPanel, 0, 184, 'Result: 2-methylpropane boils lower (−12 °C) than straight butane (−0.5 °C)!', { size: 17, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  // 5. Complete vs Incomplete Combustion ('combust')
  const combComp = sci11Compare(d.fg,
    { title: 'COMPLETE (EXCESS O₂)', col: SCI11.good,
      body: '• Products: **CO₂ + H₂O ONLY**\n• **CH₄ + 2O₂ → CO₂ + 2H₂O**\n• **C₅H₁₂ + 8O₂ → 5CO₂ + 6H₂O**\n• Clean blue flame' },
    { title: 'INCOMPLETE (LIMITED O₂)', col: SCI11.bad,
      body: '• Products: **CO** and/or **C (soot)** + **H₂O**\n• **Carbon monoxide (CO)** is **TOXIC**!\n• Colourless & odourless\n• Yellow smoky flame' },
    { w: 724 });

  // 6. Carbon monoxide haemoglobin card ('cotoxic')
  const cCo = sci11Card(d.fg,
    '**WHY CARBON MONOXIDE (CO) IS DEADLY:**\n• Colourless and odourless — hard to detect!\n• Binds **strongly to haemoglobin** in red blood cells\n• Reduces the blood\'s ability to transport **oxygen**!',
    { w: 700, size: 23, tab: 'TOXIC CO ALERT', tabCol: '#B91C1C', stroke: SCI11.bad, boldFill: '#FFE45C' });

  // 7. UV-light photochemical substitution chamber ('uvsub')
  const uvPanel = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.violet, 'stroke-width': 4 }, uvPanel);
  T(uvPanel, 0, -170, 'ALKANES + HALOGENS · PHOTOCHEMICAL SUBSTITUTION', { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const uvChip = chip(uvPanel, 'UV LIGHT REQUIRED! (splits Cl₂ / Br₂ into radicals)', { size: 17.5, fill: '#4C1D95', stroke: '#C084FC', sw: 2.5, color: '#FFE45C' });
  tr(uvChip, 0, -118);
  // Reaction equations box
  E('rect', { x: -322, y: -74, width: 644, height: 158, rx: 16, fill: 'rgba(255,255,255,0.05)', stroke: '#A78BFA', 'stroke-width': 3 }, uvPanel);
  T(uvPanel, 0, -32, 'CH₄  +  Cl₂   →   CH₃Cl  +  HCl', { size: 28, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(uvPanel, 0, 2, '(chloromethane  +  hydrogen chloride)', { size: 17, weight: 700, anchor: 'middle', fill: '#C4B5FD', font: FB });
  T(uvPanel, 0, 48, 'CH₄  +  Br₂   →   CH₃Br  +  HBr', { size: 28, weight: 800, anchor: 'middle', fill: '#FDBA74' });
  T(uvPanel, 0, 74, '(bromomethane  +  hydrogen bromide)', { size: 17, weight: 700, anchor: 'middle', fill: '#FED7AA', font: FB });
  // Animated swapping atoms badge
  E('rect', { x: -322, y: 108, width: 644, height: 80, rx: 14, fill: 'rgba(20,83,45,0.52)', stroke: '#56D69B', 'stroke-width': 2.5 }, uvPanel);
  T(uvPanel, 0, 140, 'ONE H atom swaps for ONE halogen atom → ALWAYS TWO PRODUCTS!', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(uvPanel, 0, 170, 'Alkanes are unreactive without UV (strong, non-polar single bonds)!', { size: 17, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  d.shot(0, { set: 'stage', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('stems') - 0.05, { set: 'stage', cast: { mole: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('alkanedef') - 0.05, { set: 'stage', cast: { mole: { x: 205, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('isomers') - 0.05, { set: 'stage', cast: { rohan: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('posiso') - 0.05, { set: 'stage', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('combust') - 0.05, { set: 'stage', cast: { joule: { x: 205, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('cotoxic') - 0.05, { conf: 'cell', cast: { cell: { x: 240, y: 440, s: 1.0, mood: 'annoyed' } } })
    .shot(at('uvsub') - 0.05, { conf: 'mole', cast: { mole: { x: 240, y: 440, s: 1.0, mood: 'smug' } } });

  d.pop(homolSteps, at('homol') + 0.06, end('homol') + 0.12, 780, 370);
  d.pop(stemPanel, at('stems') + 0.06, end('stems') + 0.12, 780, 375);
  d.pop(alkPanel, at('alkanedef') + 0.06, end('alkanedef') + 0.12, 780, 378);
  d.pop(isoPanel, at('isomers') + 0.05, end('posiso') + 0.15, 780, 382);
  d.pop(combComp, at('combust') + 0.06, end('combust') + 0.12, 780, 370);
  d.pop(cCo, at('cotoxic') + 0.06, end('cotoxic') + 0.12, 785, 365);
  d.pop(uvPanel, at('uvsub') + 0.06, end('uvsub') + 0.2, 785, 375);

  return t => {
    d.upd(t);
    if (t >= at('homol') - 0.05 && t <= end('homol') + 0.2) {
      homolSteps.step(1 + 3.2 * P(t, at('homol') + 0.2, Math.max(2, end('homol') - at('homol') - 1.0), linear));
    }
    if (t >= at('stems') - 0.05 && t <= end('stems') + 0.2) {
      stemBoxes.forEach((b, k) => op(b, 0.3 + 0.7 * P(t, at('stems') + k * 0.45, 0.35, pop)));
    }
    if (t >= at('isomers') - 0.05 && t <= end('posiso') + 0.25) {
      const pBr = P(t, mid('isomers', 0.25), 0.7, pop);
      op(brStem, pBr); op(brC, pBr);
      const onPos = t >= at('posiso') - 0.05;
      setText(isoTitle, onPos
        ? 'POSITION ISOMERS — MOVE THE FUNCTIONAL GROUP!'
        : 'STRUCTURAL ISOMERS OF C₄H₁₀ — SAME FORMULA, DIFFERENT SHAPE!');
      setText(isoFoot1, onPos
        ? 'Alkene double bond position:  but-1-ene  vs  but-2-ene!'
        : 'Compact branched chains cannot pack closely → WEAKER dispersion forces!');
      setText(isoFoot2, onPos
        ? 'Alcohol –OH position:  propan-1-ol  vs  propan-2-ol!'
        : 'Result: 2-methylpropane boils lower (−12 °C) than straight butane (−0.5 °C)!');
    }
  };
});
