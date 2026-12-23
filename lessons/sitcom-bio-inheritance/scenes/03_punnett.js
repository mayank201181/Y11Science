/* Scene 3: Monohybrid Punnett squares & sex determination. Bespoke Live Animated Punnett Square Builder
   stepping through Bb x Bb (1:2:1 genotype vs 3:1 phenotype, 25% bb), Test Cross Bb x bb (1:1), and
   Sex Determination XX x XY (50:50 independent every pregnancy), plus Gambler's Fallacy smasher. */
scene('punnett', S => {
  const { at, end, mid } = S;
  const d = sci11Director(S);

  d.add('room', sci11Room(d.bg));
  d.add('stage', sci11StageBg(d.bg));
  d.who('rohan'); d.who('dr_patel'); d.who('cell'); d.who('mole');

  // 1. Six-term Genetics Vocabulary Card ('vocab')
  const vocabG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.accent, 'stroke-width': 4 }, vocabG);
  T(vocabG, 0, -178, 'GENETICS VOCABULARY — SIX ESSENTIAL TERMS', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const terms = [
    ['Dominant (B)', 'Expressed with 1 copy (capital)', '#56D69B', -172, -96],
    ['Recessive (b)', 'Needs 2 copies (lower-case)', '#F06A8A', 172, -96],
    ['Genotype', 'Allele pair (BB, Bb, or bb)', '#38BDF8', -172, 14],
    ['Phenotype', 'Observable trait (black / white)', '#F5B731', 172, 14],
    ['Homozygous', 'Two identical alleles (BB, bb)', '#A78BFA', -172, 124],
    ['Heterozygous', 'Two different alleles (Bb)', '#2DD4BF', 172, 124],
  ];
  terms.forEach(([hd, desc, col, cx, cy]) => {
    E('rect', { x: cx - 160, y: cy - 42, width: 320, height: 88, rx: 14, fill: 'rgba(255,255,255,0.05)', stroke: col, 'stroke-width': 2.5 }, vocabG);
    T(vocabG, cx, cy - 8, hd, { size: 21, weight: 800, anchor: 'middle', fill: col });
    T(vocabG, cx, cy + 26, desc, { size: 17.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });
  });

  // 2. Backwards Guinea-Pig Deduction Panel ('back')
  const backG = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.sky, 'stroke-width': 4 }, backG);
  T(backG, 0, -168, 'WORKING BACKWARDS — GUINEA PIG FUR (B / b)', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const pB = chip(backG, 'Black Parent: ??', { size: 23, fill: '#1E293B', stroke: '#38BDF8', sw: 3, color: '#FFFFFF' }); tr(pB, -185, -86);
  T(backG, 0, -78, '×', { size: 32, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const pW = chip(backG, 'White Parent: bb', { size: 23, fill: '#334155', stroke: '#F8FAFC', sw: 3, color: '#FFFFFF' }); tr(pW, 185, -86);
  arrow(backG, 0, -48, 0, 4, { color: '#FFE45C', width: 5, head: 14 });
  const f1Box = chip(backG, 'ALL F1 Offspring = BLACK (every pup gets b + B → Bb!)', { size: 20, fill: '#14532D', stroke: '#56D69B', sw: 3, color: '#FFFFFF' }); tr(f1Box, 0, 38);
  E('rect', { x: -310, y: 88, width: 620, height: 96, rx: 14, fill: 'rgba(245,183,49,0.14)', stroke: SCI11.gold, 'stroke-width': 2.5 }, backG);
  T(backG, 0, 124, '✓  Black parent MUST be homozygous dominant **BB**!', { size: 22, weight: 800, anchor: 'middle', fill: '#56D69B', boldFill: '#FFE45C' });
  T(backG, 0, 160, '✗  If it were Bb, Bb × bb would produce 50% white (bb) pups!', { size: 18, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });

  // 3. SHOWPIECE: Live Animated Punnett Square Builder ('grid1', 'grid2', 'test', 'sex1')
  const punPanel = G(d.fg);
  E('rect', { x: -355, y: -235, width: 710, height: 470, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.gold, 'stroke-width': 4 }, punPanel);
  const punTitle = T(punPanel, 0, -192, 'LIVE PUNNETT SQUARE: Bb × Bb', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Helper to construct a clean 2x2 Punnett square sub-layer
  function makeGrid(parent, topG, leftG, cells) {
    const g = G(parent);
    // Column headers
    topG.forEach((txt, c) => {
      E('circle', { cx: -115 + c * 140, cy: -120, r: 24, fill: '#0C4A6E', stroke: '#38BDF8', 'stroke-width': 3 }, g);
      T(g, -115 + c * 140, -112, txt, { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    });
    // Row headers
    leftG.forEach((txt, r) => {
      E('circle', { cx: -222, cy: -38 + r * 92, r: 24, fill: '#14532D', stroke: '#56D69B', 'stroke-width': 3 }, g);
      T(g, -222, -30 + r * 92, txt, { size: 24, weight: 800, anchor: 'middle', fill: '#BBF7D0' });
    });
    // 4 grid boxes
    const boxes = cells.map((cellData, idx) => {
      const r = Math.floor(idx / 2), c = idx % 2;
      const bx = -185 + c * 140, by = -84 + r * 92;
      E('rect', { x: bx, y: by, width: 140, height: 92, fill: cellData.bg, stroke: '#38BDF8', 'stroke-width': 3 }, g);
      const inner = G(g);
      T(inner, bx + 70, by + 44, cellData.geno, { size: 30, weight: 800, anchor: 'middle', fill: cellData.col });
      T(inner, bx + 70, by + 74, cellData.pheno, { size: 17, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
      return inner;
    });
    g.boxes = boxes;
    return g;
  }

  // Sub-layer A: Bb x Bb
  const gBb = makeGrid(punPanel, ['B', 'b'], ['B', 'b'], [
    { geno: 'BB', pheno: 'Black', bg: '#16324F', col: '#56D69B' },
    { geno: 'Bb', pheno: 'Black', bg: '#16324F', col: '#56D69B' },
    { geno: 'Bb', pheno: 'Black', bg: '#16324F', col: '#56D69B' },
    { geno: 'bb', pheno: 'White', bg: '#4C1D42', col: '#FB7185' },
  ]);
  // Right-side summary cards for Bb x Bb
  const bbRight = G(gBb);
  E('rect', { x: 112, y: -130, width: 222, height: 112, rx: 14, fill: 'rgba(56,189,248,0.14)', stroke: '#38BDF8', 'stroke-width': 2.5 }, bbRight);
  T(bbRight, 223, -98, 'GENOTYPE RATIO', { size: 17, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(bbRight, 223, -64, '1 BB : 2 Bb : 1 bb', { size: 20, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(bbRight, 223, -34, 'Ratio = 1 : 2 : 1', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  E('rect', { x: 112, y: -4, width: 222, height: 112, rx: 14, fill: 'rgba(34,197,94,0.16)', stroke: '#56D69B', 'stroke-width': 2.5 }, bbRight);
  T(bbRight, 223, 28, 'PHENOTYPE RATIO', { size: 17, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(bbRight, 223, 62, '3 Black : 1 White', { size: 21, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(bbRight, 223, 92, 'P(bb) = 1/4 = 25%', { size: 18, weight: 800, anchor: 'middle', fill: '#FB7185' });

  const chainBar = chip(gBb, '5-Step Chain:  Parents  →  Gametes  →  Grid  →  Phenotypes  →  Ratio', { size: 17.5, fill: '#1E293B', stroke: SCI11.gold, sw: 2.5, color: '#FFE45C' });
  tr(chainBar, 0, 172);

  // Sub-layer B: Test Cross Bb x bb
  const gTest = makeGrid(punPanel, ['B', 'b'], ['b', 'b'], [
    { geno: 'Bb', pheno: 'Black (50%)', bg: '#16324F', col: '#56D69B' },
    { geno: 'bb', pheno: 'White (50%)', bg: '#4C1D42', col: '#FB7185' },
    { geno: 'Bb', pheno: 'Black (50%)', bg: '#16324F', col: '#56D69B' },
    { geno: 'bb', pheno: 'White (50%)', bg: '#4C1D42', col: '#FB7185' },
  ]);
  E('rect', { x: 112, y: -120, width: 222, height: 222, rx: 16, fill: 'rgba(139,92,246,0.18)', stroke: '#A78BFA', 'stroke-width': 3 }, gTest);
  T(gTest, 223, -84, 'TEST CROSS', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(gTest, 223, -46, 'Bb × bb', { size: 26, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(gTest, 223, -6, 'Ratio = 1 : 1', { size: 22, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(gTest, 223, 28, '50% Black : 50% White', { size: 17, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  T(gTest, 223, 62, 'Any white pup proves\nparent is heterozygous!', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB, lh: 20 });
  T(gTest, 0, 176, 'Cross unknown dominant with homozygous recessive (bb) to reveal genotype!', { size: 18, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });

  // Sub-layer C: Sex Determination XX x XY
  const gSex = makeGrid(punPanel, ['X', 'Y'], ['X', 'X'], [
    { geno: 'XX', pheno: 'Female (♀)', bg: '#4C1D3D', col: '#F9A8D4' },
    { geno: 'XY', pheno: 'Male (♂)', bg: '#16324F', col: '#7DD3FC' },
    { geno: 'XX', pheno: 'Female (♀)', bg: '#4C1D3D', col: '#F9A8D4' },
    { geno: 'XY', pheno: 'Male (♂)', bg: '#16324F', col: '#7DD3FC' },
  ]);
  E('rect', { x: 112, y: -116, width: 222, height: 204, rx: 16, fill: 'rgba(20,184,166,0.18)', stroke: '#2DD4BF', 'stroke-width': 3 }, gSex);
  T(gSex, 223, -76, '23rd PAIR', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(gSex, 223, -40, '50% XX · 50% XY', { size: 21, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(gSex, 223, -4, 'Ratio = 1 : 1', { size: 20, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(gSex, 223, 34, 'Mother gives X only.\nFather gives X or Y!', { size: 16.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB, lh: 22 });
  T(gSex, 0, 176, 'The **FATHER** determines the sex of the child (Y triggers male development)', { size: 18, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  // 4. Gambler's Fallacy Smasher ('fallacy')
  const falG = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.rose, 'stroke-width': 4 }, falG);
  T(falG, 0, -168, 'GAMBLER\'S FALLACY TRAP — INDEPENDENT EVENTS!', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  ['Son 1 (XY)', 'Son 2 (XY)', 'Son 3 (XY)'].forEach((lbl, i) => {
    const b = chip(falG, lbl, { size: 19, fill: '#0C4A6E', stroke: '#38BDF8', sw: 2.5, color: '#FFFFFF' });
    tr(b, -210 + i * 165, -92);
  });
  const q4 = chip(falG, 'Baby 4: ?', { size: 20, fill: '#4C1D95', stroke: '#FFE45C', sw: 3, color: '#FFE45C' }); tr(q4, 255, -92);
  const badRow = G(falG);
  T(badRow, 0, -14, '✗  "87.5% chance Baby 4 is a girl!"', { size: 27, weight: 800, anchor: 'middle', fill: '#FF6B6B' });
  const badStrike = strike(badRow, -245, -22, 245, '#EF4444');
  const indepChip = chip(falG, 'EVERY PREGNANCY = 50% GIRL · 50% BOY!', { size: 24, fill: '#14532D', stroke: '#56D69B', sw: 3.5, color: '#FFFFFF' }); tr(indepChip, 0, 74);
  T(falG, 0, 152, 'Previous births NEVER change the next sperm — probability stays **50% (0.5)**!', { size: 17.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', boldFill: '#FFE45C', font: FB });

  d.shot(0, { set: 'room', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('back') - 0.05, { set: 'stage', cast: { rohan: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('grid1') - 0.05, { set: 'stage', cast: { mole: { x: 205, y: 475, s: 0.94, mood: 'happy' } } })
    .shot(at('grid2') - 0.05, { set: 'stage', cast: { mole: { x: 205, y: 475, s: 0.94, mood: 'smug' } } })
    .shot(at('test') - 0.05, { set: 'stage', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('sex1') - 0.05, { set: 'stage', cast: { cell: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('fallacy') - 0.05, { conf: 'dr_patel', cast: { dr_patel: { x: 245, y: 455, s: 1.0, mood: 'deadpan' } } });

  d.pop(vocabG, at('vocab') + 0.05, end('vocab') + 0.2, 780, 385);
  d.pop(backG, at('back') + 0.06, end('back') + 0.2, 780, 385);
  d.pop(punPanel, at('grid1') + 0.05, end('sex1') + 0.2, 780, 385);
  d.pop(falG, at('fallacy') + 0.06, end('fallacy') + 0.3, 785, 385);

  return t => {
    d.upd(t);
    if (t >= at('grid1') && t <= end('sex1') + 0.3) {
      const onG2 = t >= at('grid2') - 0.05;
      const onTest = t >= at('test') - 0.05;
      const onSex = t >= at('sex1') - 0.05;
      op(gBb, !onTest ? 1 : 0);
      op(gTest, onTest && !onSex ? 1 : 0);
      op(gSex, onSex ? 1 : 0);
      if (onSex) {
        setText(punTitle, 'SEX DETERMINATION: XX × XY (50% GIRL : 50% BOY)');
        gSex.boxes.forEach((b, i) => op(b, P(t, mid('sex1', 0.12 + i * 0.14), 0.35, pop)));
      } else if (onTest) {
        setText(punTitle, 'TEST CROSS (NAME BEYOND 4BI1): Bb × bb');
        gTest.boxes.forEach((b, i) => op(b, P(t, mid('test', 0.12 + i * 0.14), 0.35, pop)));
      } else {
        setText(punTitle, onG2 ? 'MONOHYBRID CROSS: Bb × Bb (1:2:1 vs 3:1)' : 'PUNNETT SQUARE SETUP: Bb × Bb');
        gBb.boxes.forEach((b, i) => op(b, onG2 ? P(t, at('grid2') + i * 0.28, 0.35, pop) : 0));
        op(bbRight, onG2 ? P(t, mid('grid2', 0.28), 0.45, pop) : 0);
      }
    }
    if (t >= at('fallacy') && t <= end('fallacy') + 0.3) {
      badStrike.set(P(t, mid('fallacy', 0.35), 0.4, easeOut));
      const ip = P(t, mid('fallacy', 0.52), 0.4, pop);
      op(indepChip, clamp(ip * 2)); tr(indepChip, 0, 74, 0.75 + 0.25 * ip);
    }
  };
});
