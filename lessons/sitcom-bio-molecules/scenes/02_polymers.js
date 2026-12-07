/* Scene 2: Carbs, lipids & proteins built — Bespoke Monomer -> Polymer Assembly Bench:
   (1) Starch (alpha-coiled, compact/insoluble) vs Glycogen (highly branched, rapid release) vs
       Cellulose (beta straight chains + H-bond cross-links, no human cellulase);
   (2) Lipids: 1 Glycerol + 3 Fatty Acids E-Shape -> Triglyceride + 3 H2O via 3 ester bonds,
       plus Saturated (solid fat) vs Unsaturated (liquid oil) & hydrophobic roles;
   (3) Proteins: 20 Amino Acids (-NH2 & -COOH) via peptide bonds -> Primary sequence folding
       into a 3-D Enzyme active site (lock-and-key), collagen/keratin & haemoglobin. */
scene('polymers', S => {
  const { at, end, mid } = S;
  const d = sci11Director(S);

  d.add('stage', sci11StageBg(d.bg));
  d.add('room', sci11Room(d.bg));
  d.who('rohan'); d.who('dr_patel'); d.who('cell'); d.who('mole'); d.who('joule');

  // === PANEL A: THREE GLUCOSE POLYMERS (starch / glyc / cellu) ===
  const polyPanel = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.emerald, 'stroke-width': 4 }, polyPanel);
  const polyHead = T(polyPanel, 0, -184, 'SAME GLUCOSE MONOMER — THREE POLYMERS', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Sub-layer 1: Starch helical coil
  const starchG = G(polyPanel);
  E('path', { d: 'M-255,-45 C-215,-120 -135,-120 -105,-45 C-75,30 -15,30 15,-45 C45,-120 115,-120 145,-45 C175,30 235,30 265,-45', fill: 'none', stroke: '#38BDF8', 'stroke-width': 7, 'stroke-linecap': 'round' }, starchG);
  [[-250, -48], [-175, -96], [-105, -45], [-45, 10], [15, -45], [80, -96], [145, -45], [205, 10], [260, -45]].forEach(([x, y]) => {
    const u = molGlucose(starchG, 18, {}); tr(u, x, y);
  });
  const stBadge = chip(starchG, 'STARCH · PLANTS · ALPHA (α) BONDS', { size: 20, fill: '#0C4A6E', stroke: '#38BDF8', sw: 2.5, color: '#BAE6FD' }); tr(stBadge, 0, -138);
  T(starchG, 0, 82, 'Coiled & branched → **compact** and **insoluble**', { size: 23, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB });
  T(starchG, 0, 120, 'Does NOT lower water potential (no osmosis) · Digested by **amylase**', { size: 21, weight: 700, anchor: 'middle', fill: '#E2E8F0', boldFill: '#FFE45C', font: FB });

  // Sub-layer 2: Glycogen highly branched tree
  const glycG = G(polyPanel);
  const gLines = [
    [-250, 20, 250, 20], [-140, 20, -210, -68], [-50, 20, -100, -82],
    [40, 20, 90, -82], [130, 20, 205, -66], [-100, -82, -165, -105], [90, -82, 165, -105],
  ];
  gLines.forEach(([x1, y1, x2, y2]) => E('line', { x1, y1, x2, y2, stroke: '#F5B731', 'stroke-width': 6, 'stroke-linecap': 'round' }, glycG));
  const gEnds = [[-250, 20], [250, 20], [-210, -68], [-165, -105], [165, -105], [205, -66]];
  const endGlows = gEnds.map(([x, y]) => E('circle', { cx: x, cy: y, r: 22, fill: glow('#56D69B') }, glycG));
  [[-250, 20], [-140, 20], [-50, 20], [40, 20], [130, 20], [250, 20], [-210, -68], [-100, -82], [90, -82], [205, -66], [-165, -105], [165, -105]].forEach(([x, y]) => {
    const u = molGlucose(glycG, 15, {}); tr(u, x, y);
  });
  const glBadge = chip(glycG, 'GLYCOGEN · ANIMALS (LIVER & MUSCLE) · α BONDS', { size: 19, fill: '#78350F', stroke: '#F5B731', sw: 2.5, color: '#FDE68A' }); tr(glBadge, 0, -142);
  T(glycG, 0, 82, '**MORE branched** → MANY free ends for **RAPID glucose release**', { size: 20, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB });
  T(glycG, 0, 118, 'Edge = **SPEED** of release (NOT extra energy per gram!)', { size: 19, weight: 700, anchor: 'middle', fill: '#E2E8F0', boldFill: '#FFE45C', font: FB });

  // Sub-layer 3: Cellulose straight parallel H-bonded chains
  const celluG = G(polyPanel);
  const rowsY = [-86, -24, 38];
  rowsY.forEach((ry, ri) => {
    E('line', { x1: -265, y1: ry, x2: 265, y2: ry, stroke: '#56D69B', 'stroke-width': 6 }, celluG);
    for (let k = 0; k < 7; k++) {
      const gx = -240 + k * 80;
      const u = molGlucose(celluG, 16, {}); tr(u, gx, ry, 1, k % 2 ? 180 : 0);
      if (ri < 2) {
        E('line', { x1: gx, y1: ry + 18, x2: gx, y2: rowsY[ri + 1] - 18, stroke: '#38BDF8', 'stroke-width': 3, 'stroke-dasharray': '5 4' }, celluG);
      }
    }
  });
  const ceBadge = chip(celluG, 'CELLULOSE · PLANT CELL WALLS · BETA (β) BONDS', { size: 19, fill: '#14532D', stroke: '#56D69B', sw: 2.5, color: '#BBF7D0' }); tr(ceBadge, 0, -140);
  T(celluG, 0, 92, 'Every 2nd glucose flips **180°** → straight **H-bonded** chains', { size: 20, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#38BDF8', font: FB });
  T(celluG, 0, 128, 'Tough fibres · Humans lack **cellulase** → **dietary fibre**', { size: 19, weight: 700, anchor: 'middle', fill: '#E2E8F0', boldFill: '#FFE45C', font: FB });

  // === PANEL B: TRIGLYCERIDE E-SHAPE ASSEMBLY ('lipid') ===
  const lipPanel = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.gold, 'stroke-width': 4 }, lipPanel);
  T(lipPanel, 0, -180, 'TRIGLYCERIDE ASSEMBLY: 1 GLYCEROL + 3 FATTY ACIDS', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Vertical Glycerol backbone (left of E-shape)
  const glycBar = G(lipPanel);
  E('rect', { x: -245, y: -120, width: 74, height: 220, rx: 16, fill: 'rgba(167,139,250,0.28)', stroke: '#A78BFA', 'stroke-width': 4 }, glycBar);
  T(glycBar, -208, -2, '1\nGlycerol', { size: 20, weight: 800, anchor: 'middle', fill: '#DDD6FE', lh: 24 });
  // 3 Fatty acid bars (sliding in to form the E-shape)
  const faBars = [-82, -10, 62].map((fy, idx) => {
    const fg = G(lipPanel);
    E('rect', { x: 0, y: -24, width: 225, height: 48, rx: 14, fill: 'rgba(245,183,49,0.24)', stroke: '#F5B731', 'stroke-width': 3.5 }, fg);
    // Hydrocarbon zigzag inside bar
    E('path', { d: 'M24,4 L48,-8 L72,8 L96,-8 L120,8 L144,-8 L168,8 L192,-8 L206,2', fill: 'none', stroke: '#FDE68A', 'stroke-width': 3.5, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, fg);
    T(fg, 112, -29, `Fatty acid ${idx + 1}`, { size: 17, weight: 700, anchor: 'middle', fill: '#FDE68A' });
    return { g: fg, y: fy };
  });
  // 3 Ester bonds + 3 H2O droplets popping out
  const esterG = G(lipPanel);
  [-82, -10, 62].forEach(fy => {
    E('line', { x1: -171, y1: fy, x2: -115, y2: fy, stroke: '#56D69B', 'stroke-width': 8, 'stroke-linecap': 'round' }, esterG);
  });
  const esterTag = chip(lipPanel, '3 ESTER BONDS', { size: 17, fill: '#14532D', stroke: '#56D69B', sw: 2.5, color: '#FFFFFF' }); tr(esterTag, -143, 122);
  const lipWaters = [-82, -10, 62].map(fy => {
    const w = G(lipPanel);
    const drop = molH2O(w, 13, {}); tr(drop, 0, 0);
    T(w, 32, 6, '+ H₂O', { size: 19, weight: 800, fill: '#38BDF8' });
    return { g: w, y: fy };
  });
  T(lipPanel, 0, 162, 'Condensation makes **3 ester bonds** & releases **3 H₂O**!', { size: 20, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB });
  T(lipPanel, 0, 194, 'Never reverse to 3 glycerols + 1 fatty acid!', { size: 19, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });

  // === PANEL C: SATURATED vs UNSATURATED & LIPID FUNCTIONS ('satoil') ===
  const satPanel = sci11Compare(d.fg, {
    title: 'SOLID FATS (SATURATED)',
    col: '#F5B731',
    body: '• **Straight** fatty acid chains\n• Pack **tightly** → solid at room temp\n• Roles: **>2× energy/g** (long-term store), **thermal insulation** under skin',
  }, {
    title: 'LIQUID OILS (UNSATURATED)',
    col: '#38BDF8',
    body: '• **Kinked** chains (double bonds)\n• Pack **loosely** → liquid at room temp\n• **Hydrophobic** non-polar tails → **waterproofing** & **cell membranes**',
  }, { w: 720 });

  // === PANEL D: AMINO ACIDS -> FOLDED 3-D PROTEIN ('amino' & 'fold') ===
  const protPanel = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.violet, 'stroke-width': 4 }, protPanel);
  const pHead = T(protPanel, 0, -180, 'PROTEINS: AMINO ACIDS → 3-D FOLDED SHAPE', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Amino acid monomer + peptide chain view ('amino')
  const aaView = G(protPanel);
  // Show one big amino acid diagram
  E('rect', { x: -295, y: -130, width: 140, height: 68, rx: 14, fill: 'rgba(86,214,155,0.2)', stroke: '#56D69B', 'stroke-width': 3 }, aaView);
  T(aaView, -225, -100, '–NH₂', { size: 24, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(aaView, -225, -74, 'Amino (N!)', { size: 17, weight: 700, anchor: 'middle', fill: '#BBF7D0', font: FB });
  E('circle', { cx: -92, cy: -96, r: 34, fill: 'rgba(167,139,250,0.25)', stroke: '#A78BFA', 'stroke-width': 3 }, aaView);
  T(aaView, -92, -88, 'C', { size: 26, weight: 800, anchor: 'middle', fill: '#DDD6FE' });
  E('rect', { x: -28, y: -130, width: 156, height: 68, rx: 14, fill: 'rgba(56,189,248,0.2)', stroke: '#38BDF8', 'stroke-width': 3 }, aaView);
  T(aaView, 50, -100, '–COOH', { size: 24, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(aaView, 50, -74, 'Carboxyl group', { size: 17, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });
  E('line', { x1: -155, y1: -96, x2: -126, y2: -96, stroke: '#FFFFFF', 'stroke-width': 4 }, aaView);
  E('line', { x1: -58, y1: -96, x2: -28, y2: -96, stroke: '#FFFFFF', 'stroke-width': 4 }, aaView);
  const aaCount = chip(aaView, '20 types', { size: 20, fill: '#3B0764', stroke: '#A78BFA', sw: 2.5, color: '#FFE45C' }); tr(aaCount, 226, -96);
  // Peptide chain row below
  const beadCols = ['#38BDF8', '#56D69B', '#F5B731', '#F06A8A', '#A78BFA', '#38BDF8'];
  beadCols.forEach((col, i) => {
    const bx = -225 + i * 90;
    if (i < 5) E('line', { x1: bx + 24, y1: 28, x2: bx + 66, y2: 28, stroke: '#FFE45C', 'stroke-width': 6 }, aaView);
    E('circle', { cx: bx, cy: 28, r: 24, fill: ball(col, '#1E293B'), stroke: '#FFFFFF', 'stroke-width': 2.5 }, aaView);
    T(aaView, bx, 35, `AA${i + 1}`, { size: 16, weight: 800, anchor: 'middle', fill: '#0F172A' });
  });
  T(aaView, 0, 96, '**Peptide bonds** link amino acids → **Polypeptide chain**', { size: 23, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(aaView, 0, 134, 'The **–NH₂ amino group** supplies protein’s distinctive **Nitrogen (N)**', { size: 20, weight: 700, anchor: 'middle', fill: '#BBF7D0', boldFill: '#56D69B', font: FB });

  // Folded 3-D enzyme active site view ('fold')
  const foldView = G(protPanel);
  // Animated folded protein body with a lock-and-key notch (active site)
  const enzBody = E('path', { d: 'M-240,-95 C-285,-35 -265,70 -195,95 C-110,120 -35,75 -20,25 L-65,25 L-95,-15 L-65,-55 L-20,-55 C-35,-110 -150,-145 -240,-95 Z', fill: 'rgba(167,139,250,0.32)', stroke: '#A78BFA', 'stroke-width': 5 }, foldView);
  // Sulfur bridge
  E('line', { x1: -215, y1: -48, x2: -155, y2: 46, stroke: '#FFE45C', 'stroke-width': 4, 'stroke-dasharray': '6 4' }, foldView);
  T(foldView, -190, 8, 'S–S', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Substrate triangle gliding into active site
  const subShape = G(foldView);
  E('polygon', { points: '0,-38 -36,0 0,38 56,38 56,-38', fill: ball('#56D69B', '#15803D'), stroke: '#BBF7D0', 'stroke-width': 3 }, subShape);
  T(subShape, 18, 7, 'Sub', { size: 19, weight: 800, anchor: 'middle', fill: '#0F172A' });
  // Right-side roles list
  const r1 = chip(foldView, 'Enzymes · Complementary active site', { size: 19, w: 332, fill: '#3B0764', stroke: '#A78BFA', sw: 2.5, color: '#FFFFFF' }); tr(r1, 168, -88);
  const r2 = chip(foldView, 'Collagen / Keratin · Strong fibres', { size: 19, w: 332, fill: '#0C4A6E', stroke: '#38BDF8', sw: 2.5, color: '#FFFFFF' }); tr(r2, 168, -16);
  const r3 = chip(foldView, 'Haemoglobin · Binds O₂', { size: 19, w: 332, fill: '#7F1D1D', stroke: '#FB7185', sw: 2.5, color: '#FFFFFF' }); tr(r3, 168, 56);
  T(foldView, 0, 152, '**Primary structure** (amino acid order) → **3-D shape** → **Function**!', { size: 20, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  d.shot(0, { set: 'stage', cast: { cell: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('glyc') - 0.05, { set: 'stage', cast: { rohan: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('cellu') - 0.05, { set: 'stage', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'deadpan' } } })
    .shot(at('lipid') - 0.05, { set: 'stage', cast: { mole: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('satoil') - 0.05, { set: 'stage', cast: { joule: { x: 205, y: 475, s: 0.96, mood: 'smug' } } })
    .shot(at('amino') - 0.05, { set: 'stage', cast: { mole: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('fold') - 0.05, { conf: 'cell', cast: { cell: { x: 245, y: 440, s: 1.0, mood: 'happy' } } });

  d.pop(polyPanel, at('starch') + 0.05, end('cellu') + 0.2, 780, 385);
  d.pop(lipPanel, at('lipid') + 0.06, end('lipid') + 0.2, 780, 385);
  d.pop(satPanel, at('satoil') + 0.06, end('satoil') + 0.2, 780, 380);
  d.pop(protPanel, at('amino') + 0.06, end('fold') + 0.3, 785, 385);

  return t => {
    d.upd(t);
    // Switch glucose polymers across starch -> glyc -> cellu
    if (t >= at('starch') && t <= end('cellu') + 0.3) {
      const onGlyc = t >= at('glyc') - 0.05 && t < at('cellu') - 0.05;
      const onCellu = t >= at('cellu') - 0.05;
      op(starchG, (!onGlyc && !onCellu) ? 1 : 0);
      op(glycG, onGlyc ? 1 : 0);
      op(celluG, onCellu ? 1 : 0);
      if (onGlyc) endGlows.forEach((g, i) => op(g, 0.35 + 0.65 * wave(t, 1.1, i * 0.16)));
    }
    // Animate E-shape triglyceride assembly
    if (t >= at('lipid') && t <= end('lipid') + 0.3) {
      const p = P(t, at('lipid') + 0.4, 1.4, ease);
      faBars.forEach(f => tr(f.g, lerp(-20, -115, p), f.y));
      op(esterG, P(t, at('lipid') + 1.4, 0.4, linear));
      op(esterTag, P(t, at('lipid') + 1.4, 0.4, pop));
      const pw = P(t, at('lipid') + 1.6, 0.9, easeOut);
      lipWaters.forEach(w => {
        op(w.g, pw);
        tr(w.g, lerp(115, 190, pw), w.y);
      });
    }
    // Switch protein monomer -> 3-D folded enzyme
    if (t >= at('amino') && t <= end('fold') + 0.3) {
      const onFold = t >= at('fold') - 0.05;
      op(aaView, onFold ? 0 : 1);
      op(foldView, onFold ? 1 : 0);
      if (onFold) {
        const dock = P(t, at('fold') + 0.6, 1.4, ease);
        tr(subShape, lerp(10, -56, dock), -15);
      }
    }
  };
});
