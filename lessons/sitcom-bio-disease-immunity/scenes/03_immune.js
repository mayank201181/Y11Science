/* Scene 3: Phagocytes, lymphocytes & antibodies. Two WBC types comparison ->
   Bespoke Animated 3-Step Phagocytosis (Detect -> Phagosome -> Lysosome Digestion) ->
   Antigen-Antibody-Antibiotic reminder & B-Cell Clonal Expansion ->
   Bespoke Animated Y-Shaped Antibody Complementary Lock-and-Key (Match vs NO FIT!) ->
   Antigen Mutation & Annual Flu Update -> T-Lymphocytes & HIV/AIDS Impact. */
scene('immune', S => {
  const { at, end } = S;
  const d = sci11Director(S);

  d.add('room', sci11Room(d.bg));
  d.add('stage', sci11StageBg(d.bg));
  d.who('rohan'); d.who('dr_patel'); d.who('cell'); d.who('mole');

  // 1. Two WBC comparison ('wbc')
  const wbcCmp = sci11Compare(d.fg,
    { title: 'PHAGOCYTES (Non-specific)', body: 'Patrol blood & tissues\n**Engulf & digest** ANY foreign particle\nFast, general immune response', col: SCI11.sky },
    { title: 'LYMPHOCYTES (Specific)', body: 'B-cells make **complementary antibodies**\nForm long-lived **memory cells**\nT-cells coordinate / kill infected cells', col: SCI11.emerald },
    { w: 720 });

  // 2. Bespoke Animated 3-Step Phagocytosis Panel ('phago')
  const phagoG = G(d.fg);
  E('rect', { x: -360, y: -235, width: 720, height: 470, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.sky, 'stroke-width': 4 }, phagoG);
  T(phagoG, 0, -194, 'PHAGOCYTOSIS — NON-SPECIFIC ENGULF & DIGEST', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Stage boxes
  const pCols = [
    { cx: -226, col: '#38BDF8', head: '1. DETECT', sub: 'Phagocyte recognises\nforeign pathogen' },
    { cx:    0, col: '#F5B731', head: '2. ENGULF', sub: 'Membrane wraps it\ninto a phagosome' },
    { cx:  226, col: '#56D69B', head: '3. DIGEST', sub: 'Lysosome enzymes\ndestroy pathogen' },
  ];
  pCols.forEach(({ cx, col, head, sub }) => {
    E('rect', { x: cx - 104, y: -154, width: 208, height: 300, rx: 16, fill: 'rgba(255,255,255,0.04)', stroke: col, 'stroke-width': 3 }, phagoG);
    T(phagoG, cx, -118, head, { size: 21, weight: 800, anchor: 'middle', fill: col });
    T(phagoG, cx, 94, sub, { size: 17.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB, lh: 23 });
  });

  // Step 1 art: Phagocyte approaching pathogen
  const p1Cell = animalCell(phagoG, 52, 42, { fill: 'rgba(56,189,248,0.22)', stroke: '#38BDF8', sw: 4, nr: 14, seed: 4 });
  tr(p1Cell, -252, -14);
  const p1Bug = E('circle', { cx: -164, cy: -14, r: 15, fill: '#FB7185', stroke: '#FFE45C', 'stroke-width': 2.5 }, phagoG);

  // Step 2 art: Phagocyte wrapping pathogen inside phagosome vacuole
  const p2Cell = animalCell(phagoG, 62, 52, { fill: 'rgba(56,189,248,0.22)', stroke: '#38BDF8', sw: 4, nx: -22, ny: -16, nr: 14, seed: 8 });
  tr(p2Cell, 0, -14);
  const phagosome = E('circle', { cx: 18, cy: 0, r: 24, fill: 'rgba(245,183,49,0.22)', stroke: '#F5B731', 'stroke-width': 3, 'stroke-dasharray': '6 4' }, phagoG);
  const p2Bug = E('circle', { cx: 18, cy: 0, r: 13, fill: '#FB7185', stroke: '#FFE45C', 'stroke-width': 2 }, phagoG);

  // Step 3 art: Lysosomes fusing + digested fragments
  const p3Cell = animalCell(phagoG, 62, 52, { fill: 'rgba(56,189,248,0.22)', stroke: '#38BDF8', sw: 4, nx: -24, ny: -16, nr: 14, seed: 12 });
  tr(p3Cell, 226, -14);
  const lyso = E('circle', { cx: 246, cy: -18, r: 14, fill: '#FFE45C', stroke: '#B45309', 'stroke-width': 2.5 }, phagoG);
  const frags = [[236, 4], [250, 12], [228, 16], [258, -4]].map(([x, y]) =>
    E('circle', { cx: x, cy: y, r: 4.5, fill: '#56D69B' }, phagoG));
  // Displayed antigen on surface
  E('polygon', { points: '286,-22 300,-14 286,-6', fill: '#FFE45C' }, phagoG);

  T(phagoG, 0, 188, 'Antigen fragments may be displayed on surface to activate lymphocytes!', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  // 3. Antigen vs Antibody definition card ('anti')
  const cAnti = sci11Card(d.fg,
    '**Antigen:** unique molecule (usually protein) on a pathogen surface recognised as **foreign**.\n**Antibody:** Y-shaped protein made by plasma cells with binding sites (**paratopes**) **complementary in shape** to one specific antigen!',
    { w: 720, size: 24, tab: 'ANTIGEN vs ANTIBODY', tabCol: '#15803D', stroke: SCI11.emerald, boldFill: '#FFE45C' });

  // 4. B-Lymphocyte Clonal Expansion Panel ('bcell')
  const bcellG = G(d.fg);
  E('rect', { x: -360, y: -225, width: 720, height: 450, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.emerald, 'stroke-width': 4 }, bcellG);
  T(bcellG, 0, -182, 'B-LYMPHOCYTE CLONAL SELECTION & EXPANSION', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const bc1 = chip(bcellG, '1. Vast B-cell repertoire (random receptors)', { size: 19, w: 620, fill: '#1E293B', stroke: '#38BDF8', sw: 2.5, color: '#E0F2FE' }); tr(bc1, 0, -112);
  const bc2 = chip(bcellG, '2. Complementary B-cell binds pathogen ANTIGEN', { size: 19, w: 620, fill: '#1E293B', stroke: '#F5B731', sw: 2.5, color: '#FEF3C7' }); tr(bc2, 0, -34);
  arrow(bcellG, 0, -84, 0, -62, { color: '#94A3B8', width: 4, head: 10 });
  arrow(bcellG, -110, -4, -170, 38, { color: '#56D69B', width: 4, head: 11 });
  arrow(bcellG,  110, -4,  170, 38, { color: '#F5B731', width: 4, head: 11 });
  // Plasma cells box
  const plBox = G(bcellG);
  E('rect', { x: -330, y: 44, width: 312, height: 144, rx: 16, fill: 'rgba(20,83,45,0.45)', stroke: '#56D69B', 'stroke-width': 3 }, plBox);
  T(plBox, -174, 80, 'PLASMA CELLS', { size: 21, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(plBox, -174, 114, 'Secrete huge quantities of\n**complementary antibodies**\nto clear the infection', { size: 17.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB, lh: 24 });
  // Memory cells box
  const memBox = G(bcellG);
  E('rect', { x: 18, y: 44, width: 312, height: 144, rx: 16, fill: 'rgba(120,53,15,0.45)', stroke: '#F5B731', 'stroke-width': 3 }, memBox);
  T(memBox, 174, 80, 'LONG-LIVED MEMORY CELLS', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(memBox, 174, 114, 'Remain in blood for **years**\nTrigger rapid, massive\n**secondary response**!', { size: 17.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#56D69B', font: FB, lh: 24 });

  // 5. Bespoke Animated Y-Shaped Antibody Complementary Binding ('lock')
  const lockG = G(d.fg);
  E('rect', { x: -360, y: -235, width: 720, height: 470, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.gold, 'stroke-width': 4 }, lockG);
  T(lockG, 0, -194, 'COMPLEMENTARY SHAPE — LOCK & KEY SPECIFICITY', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left half: MATCHING pathogen with triangular antigens + animated descending Y-antibody
  E('rect', { x: -336, y: -158, width: 326, height: 312, rx: 16, fill: 'rgba(20,83,45,0.22)', stroke: '#56D69B', 'stroke-width': 3 }, lockG);
  T(lockG, -173, -124, 'COMPLEMENTARY FIT ✓', { size: 20, weight: 800, anchor: 'middle', fill: '#56D69B' });
  // Pathogen surface
  E('rect', { x: -306, y: 76, width: 266, height: 56, rx: 12, fill: 'rgba(251,113,133,0.28)', stroke: '#FB7185', 'stroke-width': 3 }, lockG);
  T(lockG, -173, 112, 'TARGET PATHOGEN', { size: 19, weight: 800, anchor: 'middle', fill: '#FDA4AF' });
  // Two triangular antigens
  E('polygon', { points: '-245,76 -225,40 -205,76', fill: '#FB7185', stroke: '#FFE45C', 'stroke-width': 2.5 }, lockG);
  E('polygon', { points: '-141,76 -121,40 -101,76', fill: '#FB7185', stroke: '#FFE45C', 'stroke-width': 2.5 }, lockG);
  // Animated Y-antibody with V-notched paratopes
  const yMatch = G(lockG);
  E('path', { d: 'M-173,-62 L-173,-18 L-225,18 M-173,-18 L-121,18', fill: 'none', stroke: '#56D69B', 'stroke-width': 11, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, yMatch);
  E('path', { d: 'M-246,38 L-225,14 L-204,38 M-142,38 L-121,14 L-100,38', fill: 'none', stroke: '#FFE45C', 'stroke-width': 6, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, yMatch);
  const lockChip = chip(lockG, 'AGGLUTINATES · NEUTRALISES · FLAGS', { size: 15, fill: '#14532D', stroke: '#56D69B', sw: 2, color: '#BBF7D0' });
  tr(lockChip, -173, -84);

  // Right half: DIFFERENT pathogen with square antigen -> NO FIT
  E('rect', { x: 10, y: -158, width: 326, height: 312, rx: 16, fill: 'rgba(136,19,55,0.22)', stroke: '#FB7185', 'stroke-width': 3 }, lockG);
  T(lockG, 173, -124, 'DIFFERENT ANTIGEN ✗', { size: 20, weight: 800, anchor: 'middle', fill: '#FB7185' });
  E('rect', { x: 40, y: 76, width: 266, height: 56, rx: 12, fill: 'rgba(167,139,250,0.28)', stroke: '#A78BFA', 'stroke-width': 3 }, lockG);
  T(lockG, 173, 112, 'OTHER PATHOGEN', { size: 19, weight: 800, anchor: 'middle', fill: '#DDD6FE' });
  // Square antigen
  E('rect', { x: 147, y: 40, width: 52, height: 36, rx: 3, fill: '#A78BFA', stroke: '#DDD6FE', 'stroke-width': 2.5 }, lockG);
  // Bouncing Y-antibody
  const yMiss = G(lockG);
  E('path', { d: 'M173,-62 L173,-18 L138,14 M173,-18 L208,14', fill: 'none', stroke: '#56D69B', 'stroke-width': 10, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, yMiss);
  const noFit = chip(lockG, 'NO FIT — CANNOT BIND!', { size: 17, fill: '#7F1D1D', stroke: '#FF6B6B', sw: 2.5, color: '#FECACA' });
  tr(noFit, 173, -84);
  T(lockG, 0, 194, 'Antibodies NEVER "eat" microbes — they agglutinate, neutralise toxins & flag for phagocytes!', { size: 15, weight: 800, anchor: 'middle', fill: '#E2E8F0', font: FB });

  // 6. Antigen mutation card ('mutate')
  const cMut = sci11Card(d.fg,
    '**WHY FLU VACCINES CHANGE EVERY YEAR:**\n• Influenza mutates → **surface antigen changes 3D shape**\n• Old antibodies & memory cells **no longer fit** (not complementary!)\n• Body must run a **slow new primary response** → person can fall ill again',
    { w: 720, size: 24, tab: 'ANTIGEN MUTATION', tabCol: '#B45309', stroke: SCI11.gold, boldFill: '#FFE45C' });

  // 7. T-Lymphocytes & HIV/AIDS ('hiv')
  const cHiv = sci11Card(d.fg,
    '**T-LYMPHOCYTES & HIV / AIDS:**\n• **Cytotoxic T-cells** kill infected cells · **Helper T-cells** coordinate immunity\n• **HIV** infects & **destroys helper T-lymphocytes**\n• Insufficient specific antibodies → mild secondary infections (TB, pneumonia) become fatal (**AIDS**)!',
    { w: 720, size: 23, tab: 'HIV & AIDS (4BI1)', tabCol: '#BE123C', stroke: '#FB7185', boldFill: '#FFE45C' });

  d.shot(0, { set: 'room', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('phago') - 0.05, { set: 'stage', cast: { cell: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('anti') - 0.05, { set: 'stage', cast: { cell: { x: 205, y: 475, s: 0.96, mood: 'smug' } } })
    .shot(at('bcell') - 0.05, { set: 'stage', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('lock') - 0.05, { set: 'stage', cast: { mole: { x: 205, y: 475, s: 0.94, mood: 'happy' } } })
    .shot(at('mutate') - 0.05, { conf: 'rohan', cast: { rohan: { x: 235, y: 455, s: 1.0, mood: 'shock' } } })
    .shot(at('hiv') - 0.05, { set: 'stage', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'deadpan' } } });

  d.pop(wbcCmp, at('wbc') + 0.06, end('wbc') + 0.2, 785, 380);
  d.pop(phagoG, at('phago') + 0.05, end('phago') + 0.2, 785, 385);
  d.pop(cAnti, at('anti') + 0.06, end('anti') + 0.2, 775, 365);
  d.pop(bcellG, at('bcell') + 0.05, end('bcell') + 0.2, 785, 385);
  d.pop(lockG, at('lock') + 0.05, end('lock') + 0.2, 785, 385);
  d.pop(cMut, at('mutate') + 0.06, end('mutate') + 0.2, 785, 375);
  d.pop(cHiv, at('hiv') + 0.06, end('hiv') + 0.3, 785, 380);

  return t => {
    d.upd(t);
    if (t >= at('phago') && t <= end('phago') + 0.3) {
      p1Cell.upd(t); p2Cell.upd(t); p3Cell.upd(t);
      const slide = wave(t, 2.2) * 14;
      tr(p1Bug, -slide, 0);
      tr(p2Bug, Math.sin(t * 4) * 3, Math.cos(t * 4) * 3);
      tr(phagosome, 0, 0, 1 + 0.04 * wave(t, 1.5));
      tr(lyso, -Math.sin(t * 3) * 6, Math.sin(t * 3) * 6);
      frags.forEach((f, i) => op(f, 0.45 + 0.55 * wave(t, 1.4, i * 0.2)));
    }
    if (t >= at('bcell') && t <= end('bcell') + 0.3) {
      const f = clamp((t - at('bcell')) / Math.max(0.5, end('bcell') - at('bcell')));
      op(bc1, P(f, 0.0, 0.2, pop));
      op(bc2, P(f, 0.2, 0.2, pop));
      op(plBox, P(f, 0.45, 0.22, pop));
      op(memBox, P(f, 0.65, 0.22, pop));
    }
    if (t >= at('lock') && t <= end('lock') + 0.3) {
      // Smooth lock-in of green Y antibody onto triangular antigens
      const dock = P(t, at('lock') + 0.4, 1.4, easeOut);
      tr(yMatch, 0, lerp(-36, 22, dock));
      op(lockChip, P(dock, 0.75, 0.25, pop));
      // Bounce-off on right
      const bnc = Math.abs(Math.sin(t * 3.8)) * 22;
      tr(yMiss, 0, -14 - bnc);
    }
  };
});
