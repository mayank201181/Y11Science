/* Scene 1: Xylem, phloem & vascular layout.
   Showpieces: (A) Animated Xylem One-Way Lignified Pipe vs Phloem Two-Way Sieve-Plate Highway + Companion Cell ATP,
   (B) Dicot Root / Stem / Leaf Vascular Cross-Section Trio, (C) Ring-Barking Trunk Cutaway, (D) Keyword Compare Card. */
scene('vessels', S => {
  const { at, end } = S;
  const d = sci11Director(S);

  d.add('room', sci11Room(d.bg));
  d.add('stage', sci11StageBg(d.bg));
  d.who('rohan'); d.who('dr_patel'); d.who('cell'); d.who('mole');

  // 1. Intro vascular bundles card ('intro')
  const introCard = sci11Card(d.fg,
    '**TWO VASCULAR TISSUES — ONE BUNDLE SYSTEM:**\n• No heart or blood — plants run **xylem** & **phloem** together in **vascular bundles**\n• Continuous plumbing through **root**, **stem**, and **leaf veins**!',
    { w: 710, size: 24, tab: 'VASCULAR BUNDLES', tabCol: '#0F766E', stroke: SCI11.accent, boldFill: '#FFE45C' });

  // 2. SHOWPIECE 1A: Xylem One-Way Lignified Pipe vs Phloem Two-Way Sieve-Plate Highway ('xylem'..'transloc')
  const pipePanel = G(d.fg);
  E('rect', { x: -355, y: -245, width: 710, height: 490, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.accent, 'stroke-width': 4 }, pipePanel);
  T(pipePanel, 0, -206, 'XYLEM (ONE-WAY)  vs  PHLOEM (TWO-WAY)', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left Half: Xylem Pipe
  const gXy = G(pipePanel);
  E('rect', { x: -328, y: -176, width: 312, height: 358, rx: 16, fill: 'rgba(12,74,110,0.34)', stroke: '#38BDF8', 'stroke-width': 3 }, gXy);
  T(gXy, -172, -142, 'XYLEM VESSEL', { size: 21, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(gXy, -172, -116, 'Dead · Hollow · No end walls', { size: 16.5, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });
  // Lignified tube walls with pits
  E('rect', { x: -234, y: -96, width: 100, height: 212, rx: 6, fill: '#082F49', stroke: '#D97706', 'stroke-width': 7 }, gXy);
  // Lignin rings
  for (let i = 0; i < 6; i++) {
    const yy = -74 + i * 34;
    E('line', { x1: -234, y1: yy, x2: -134, y2: yy, stroke: '#F59E0B', 'stroke-width': 3.5, opacity: 0.75 }, gXy);
  }
  // Wall pits
  [-48, 20].forEach(py => {
    E('rect', { x: -239, y: py, width: 10, height: 14, rx: 2, fill: '#38BDF8' }, gXy);
    E('rect', { x: -139, y: py + 24, width: 10, height: 14, rx: 2, fill: '#38BDF8' }, gXy);
  });
  T(gXy, -278, -36, 'Lignin\nrings', { size: 15, weight: 700, anchor: 'middle', fill: '#FBBF24', font: FB });
  T(gXy, -278, 36, 'Wall\npits', { size: 15, weight: 700, anchor: 'middle', fill: '#7DD3FC', font: FB });
  arrow(gXy, -96, 102, -96, -86, { color: '#38BDF8', width: 5, head: 12 });
  T(gXy, -64, 10, 'UP\nONLY', { size: 16, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  // Animated rising water & mineral droplets
  const xyFlow = [];
  for (let i = 0; i < 6; i++) {
    const isIon = i % 3 === 0;
    const el = E('circle', { r: isIon ? 5.5 : 7, fill: isIon ? '#C084FC' : '#38BDF8', stroke: '#FFFFFF', 'stroke-width': 1.5 }, gXy);
    xyFlow.push({ el, ph: i / 6, dx: (i % 2 ? -18 : 18) });
  }
  T(gXy, -172, 146, '**Water & mineral ions**', { size: 18, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#7DD3FC', font: FB });
  T(gXy, -172, 170, 'Roots → Leaves (Passive)', { size: 16, weight: 600, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // Right Half: Phloem Sieve Tube + Companion Cells
  const gPh = G(pipePanel);
  E('rect', { x: 16, y: -176, width: 312, height: 358, rx: 16, fill: 'rgba(20,83,45,0.36)', stroke: '#56D69B', 'stroke-width': 3 }, gPh);
  T(gPh, 172, -142, 'PHLOEM SIEVE TUBE', { size: 21, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(gPh, 172, -116, 'Living cells · Perforated sieve plates', { size: 16, weight: 700, anchor: 'middle', fill: '#BBF7D0', font: FB });
  // Sieve tube lumen
  E('rect', { x: 96, y: -96, width: 96, height: 212, rx: 6, fill: '#064E3B', stroke: '#34D399', 'stroke-width': 4 }, gPh);
  // Perforated sieve plates
  [-26, 46].forEach(py => {
    E('line', { x1: 96, y1: py, x2: 192, y2: py, stroke: '#A7F3D0', 'stroke-width': 5, 'stroke-dasharray': '10 6' }, gPh);
  });
  // Companion cell right alongside sieve tube
  E('rect', { x: 196, y: -84, width: 48, height: 188, rx: 10, fill: '#14532D', stroke: '#86EFAC', 'stroke-width': 3 }, gPh);
  E('ellipse', { cx: 220, cy: -16, rx: 12, ry: 18, fill: '#7C3AED', stroke: '#DDD6FE', 'stroke-width': 2 }, gPh);
  const atpSpark = spark(gPh, 13, { color: '#FFE45C', seed: 3 }); tr(atpSpark, 220, 44);
  T(gPh, 282, -46, 'Comp.\ncell', { size: 15, weight: 700, anchor: 'middle', fill: '#86EFAC', font: FB });
  T(gPh, 282, 46, 'ATP\nloads\nsugar', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });
  // Bidirectional arrows on left of sieve tube
  arrow(gPh, 50, 96, 50, -82, { color: '#FBBF24', width: 4, head: 10 });
  arrow(gPh, 72, -82, 72, 96, { color: '#F472B6', width: 4, head: 10 });
  // Animated sucrose & amino acid packets moving both UP & DOWN
  const phFlow = [];
  for (let i = 0; i < 4; i++) {
    const up = i % 2 === 0;
    const el = E('rect', { width: 14, height: 14, rx: 4, fill: up ? '#FBBF24' : '#F472B6', stroke: '#FFFFFF', 'stroke-width': 1.5 }, gPh);
    phFlow.push({ el, up, ph: (i * 0.25) });
  }
  T(gPh, 172, 146, '**Sucrose & amino acids** (NOT glucose!)', { size: 16.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(gPh, 172, 170, 'Source → Sink (**UP & DOWN** · ATP)', { size: 16, weight: 600, anchor: 'middle', fill: '#DCFCE7', boldFill: '#56D69B', font: FB });

  const pipeFoot = T(pipePanel, 0, 218, '', { size: 18.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });

  // 3. SHOWPIECE 1B: Dicot Root / Stem / Leaf Vascular Trio ('rootstem'..'leafvein')
  const mapPanel = G(d.fg);
  E('rect', { x: -355, y: -235, width: 710, height: 470, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.gold, 'stroke-width': 4 }, mapPanel);
  T(mapPanel, 0, -194, 'DICOT VASCULAR MAP — ROOT · STEM · LEAF', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Legend chips at top
  const legX = chip(mapPanel, 'BLUE = XYLEM', { size: 16, fill: '#0369A1', stroke: '#38BDF8', sw: 2 }); tr(legX, -110, -152);
  const legP = chip(mapPanel, 'GREEN = PHLOEM', { size: 16, fill: '#15803D', stroke: '#56D69B', sw: 2 }); tr(legP, 110, -152);

  // Box 1: Root cross-section
  const bRoot = G(mapPanel);
  E('rect', { x: -332, y: -116, width: 210, height: 280, rx: 16, fill: 'rgba(15,23,42,0.88)', stroke: '#38BDF8', 'stroke-width': 2.5 }, bRoot);
  T(bRoot, -227, -84, 'DICOT ROOT', { size: 19, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  E('circle', { cx: -227, cy: 14, r: 72, fill: '#1E2D1A', stroke: '#94A3B8', 'stroke-width': 2.5 }, bRoot);
  E('circle', { cx: -227, cy: 14, r: 46, fill: '#172318', stroke: '#FBBF24', 'stroke-width': 2.5, 'stroke-dasharray': '5 4' }, bRoot);
  E('polygon', { points: '-227,-22 -219,6 -191,14 -219,22 -227,50 -235,22 -263,14 -235,6', fill: '#38BDF8' }, bRoot);
  [[-208, -5], [-208, 33], [-246, -5], [-246, 33]].forEach(([px, py]) => E('circle', { cx: px, cy: py, r: 9, fill: '#34D399' }, bRoot));
  T(bRoot, -227, 116, 'Central **xylem star**', { size: 16, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#38BDF8', font: FB });
  T(bRoot, -227, 140, 'Resists pulling tension', { size: 15, weight: 600, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // Box 2: Stem cross-section
  const bStem = G(mapPanel);
  E('rect', { x: -105, y: -116, width: 210, height: 280, rx: 16, fill: 'rgba(15,23,42,0.88)', stroke: '#56D69B', 'stroke-width': 2.5 }, bStem);
  T(bStem, 0, -84, 'DICOT STEM', { size: 19, weight: 800, anchor: 'middle', fill: '#56D69B' });
  E('circle', { cx: 0, cy: 14, r: 72, fill: '#1E293B', stroke: '#94A3B8', 'stroke-width': 2.5 }, bStem);
  E('circle', { cx: 0, cy: 14, r: 30, fill: '#1E3A2F', stroke: '#34D399', 'stroke-width': 1.5, 'stroke-dasharray': '4 3' }, bStem);
  for (let i = 0; i < 6; i++) {
    const a = i * TAU / 6 - Math.PI / 2;
    const bx = Math.cos(a) * 53, by = 14 + Math.sin(a) * 53;
    const xi = Math.cos(a) * 47, yi = 14 + Math.sin(a) * 47;
    const po = Math.cos(a) * 59, poy = 14 + Math.sin(a) * 59;
    E('circle', { cx: bx, cy: by, r: 12, fill: '#0F172A', stroke: '#94A3B8', 'stroke-width': 1.5 }, bStem);
    E('circle', { cx: xi, cy: yi, r: 6, fill: '#38BDF8' }, bStem);
    E('circle', { cx: po, cy: poy, r: 6, fill: '#34D399' }, bStem);
  }
  T(bStem, 0, 116, 'Ring: **xylem inner**', { size: 16, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#38BDF8', font: FB });
  T(bStem, 0, 140, '**Phloem outer** · bends', { size: 15, weight: 600, anchor: 'middle', fill: '#CBD5E1', boldFill: '#56D69B', font: FB });

  // Box 3: Leaf vein cross-section
  const bLeaf = G(mapPanel);
  E('rect', { x: 122, y: -116, width: 210, height: 280, rx: 16, fill: 'rgba(15,23,42,0.88)', stroke: '#FFE45C', 'stroke-width': 2.5 }, bLeaf);
  T(bLeaf, 227, -84, 'LEAF VEIN', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('path', { d: 'M140,14 Q227,-44 314,14 Q227,76 140,14 Z', fill: '#14532D', stroke: '#86EFAC', 'stroke-width': 2.5 }, bLeaf);
  E('circle', { cx: 227, cy: 14, r: 30, fill: '#0F172A', stroke: '#CBD5E1', 'stroke-width': 2 }, bLeaf);
  E('path', { d: 'M203,14 A24,24 0 0 1 251,14 Z', fill: '#38BDF8' }, bLeaf);
  E('path', { d: 'M203,14 A24,24 0 0 0 251,14 Z', fill: '#34D399' }, bLeaf);
  T(bLeaf, 227, 8, 'Xy', { size: 14, weight: 800, anchor: 'middle', fill: '#0F172A' });
  T(bLeaf, 227, 30, 'Ph', { size: 14, weight: 800, anchor: 'middle', fill: '#0F172A' });
  T(bLeaf, 227, 116, '**Xylem UPPER**', { size: 16, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#38BDF8', font: FB });
  T(bLeaf, 227, 140, '**Phloem LOWER**', { size: 15.5, weight: 600, anchor: 'middle', fill: '#CBD5E1', boldFill: '#56D69B', font: FB });

  const mapFoot = T(mapPanel, 0, 206, '', { size: 18.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });

  // 4. SHOWPIECE 1C: Ring-Barking Trunk Proof ('ringbark')
  const ringPanel = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.violet, 'stroke-width': 4 }, ringPanel);
  T(ringPanel, 0, -182, 'RING-BARKING PROOF — PHLOEM CUT, XYLEM INTACT', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Canopy top
  E('ellipse', { cx: -155, cy: -102, rx: 105, ry: 44, fill: '#15803D', stroke: '#86EFAC', 'stroke-width': 3 }, ringPanel);
  T(ringPanel, -155, -96, 'GREEN LEAVES SURVIVE!', { size: 16, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  // Trunk with central xylem intact and outer phloem cut away in middle
  E('rect', { x: -195, y: -62, width: 80, height: 195, fill: '#0369A1', stroke: '#38BDF8', 'stroke-width': 3 }, ringPanel);
  // Outer bark + phloem above cut (with swelling!)
  E('path', { d: 'M-215,-62 L-195,-62 L-195,10 L-224,10 Q-228,-12 -215,-26 Z', fill: '#15803D', stroke: '#FBBF24', 'stroke-width': 3 }, ringPanel);
  E('path', { d: 'M-115,-62 L-95,-62 L-95,-26 Q-82,-12 -86,10 L-115,10 Z', fill: '#15803D', stroke: '#FBBF24', 'stroke-width': 3 }, ringPanel);
  // Outer bark + phloem below cut
  E('rect', { x: -215, y: 52, width: 20, height: 80, fill: '#475569', stroke: '#94A3B8', 'stroke-width': 2 }, ringPanel);
  E('rect', { x: -115, y: 52, width: 20, height: 80, fill: '#475569', stroke: '#94A3B8', 'stroke-width': 2 }, ringPanel);
  // Cut notch highlight
  T(ringPanel, -276, 36, 'Bark &\nphloem\ncut!', { size: 16, weight: 800, anchor: 'middle', fill: '#FB7185' });
  // Swollen sugar beads above cut
  [[-210, -2], [-204, -14], [-100, -2], [-106, -14]].forEach(([sx, sy]) => E('circle', { cx: sx, cy: sy, r: 5.5, fill: '#FBBF24' }, ringPanel));
  // Intact xylem upward arrow
  arrow(ringPanel, -155, 118, -155, -50, { color: '#7DD3FC', width: 5, head: 11 });
  // Starving roots at bottom
  E('rect', { x: -245, y: 132, width: 180, height: 42, rx: 10, fill: '#451A03', stroke: '#FB7185', 'stroke-width': 2.5 }, ringPanel);
  T(ringPanel, -155, 159, 'ROOTS STARVE & DIE', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FCA5A5' });

  // Explanation bullets on right side
  const rbSteps = [
    ['1. Xylem intact', 'Inner xylem carries water UP → leaves stay green!'],
    ['2. Phloem cut', 'Outer phloem gone → sucrose cannot reach roots.'],
    ['3. Swelling', 'Sucrose builds up above the cut ring!'],
    ['4. Tree dies', 'Sugar-starved roots die → water uptake stops.'],
  ];
  rbSteps.forEach(([hd, bd], i) => {
    const yy = -126 + i * 74;
    E('rect', { x: -45, y: yy, width: 374, height: 60, rx: 12, fill: 'rgba(15,23,42,0.9)', stroke: i === 0 ? '#38BDF8' : (i === 3 ? '#FB7185' : '#FBBF24'), 'stroke-width': 2 }, ringPanel);
    T(ringPanel, -28, yy + 24, hd, { size: 17.5, weight: 800, fill: '#FFE45C' });
    T(ringPanel, -28, yy + 48, bd, { size: 14.5, weight: 600, fill: '#F8FAFC', font: FB });
  });

  // 5. Compare Card ('compare')
  const cmpCard = sci11Compare(d.fg,
    { title: 'TRANSPIRATION STREAM (XYLEM)', col: SCI11.sky, body: '• Carries **water & mineral ions**\n• **Dead, hollow, lignified** tubes\n• **Upward ONLY** (roots → leaves)\n• **Passive** (evaporation pull)' },
    { title: 'TRANSLOCATION (PHLOEM)', col: SCI11.emerald, body: '• Carries **sucrose & amino acids**\n• **Living sieve tubes** + companion cells\n• **BOTH ways** (source → sink)\n• **Active** (requires **ATP**)' },
    { w: 720 });

  d.shot(0, { set: 'room', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('xylem') - 0.05, { set: 'stage', cast: { cell: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('phloem') - 0.05, { set: 'stage', cast: { cell: { x: 205, y: 475, s: 0.96, mood: 'smug' } } })
    .shot(at('transloc') - 0.05, { set: 'stage', cast: { mole: { x: 205, y: 475, s: 0.95, mood: 'happy' } } })
    .shot(at('rootstem') - 0.05, { set: 'stage', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('leafvein') - 0.05, { set: 'stage', cast: { rohan: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('ringbark') - 0.05, { set: 'stage', cast: { mole: { x: 205, y: 475, s: 0.95, mood: 'smug' } } })
    .shot(at('compare') - 0.05, { set: 'room', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'happy' } } });

  d.pop(introCard, at('intro') + 0.06, end('intro') + 0.2, 780, 365);
  d.pop(pipePanel, at('xylem') + 0.05, end('transloc') + 0.2, 780, 385);
  d.pop(mapPanel, at('rootstem') + 0.05, end('leafvein') + 0.2, 780, 380);
  d.pop(ringPanel, at('ringbark') + 0.06, end('ringbark') + 0.2, 780, 380);
  d.pop(cmpCard, at('compare') + 0.06, end('compare') + 0.3, 780, 375);

  return t => {
    d.upd(t);
    if (t >= at('xylem') && t <= end('transloc') + 0.3) {
      const sXy = t < at('phloem') - 0.05;
      const sPh = t >= at('phloem') - 0.05 && t < at('transloc') - 0.05;
      op(gXy, sXy ? 1 : 0.42);
      op(gPh, sXy ? 0.42 : 1);
      atpSpark.upd(t);
      xyFlow.forEach(f => {
        const p = ((t * 0.55) + f.ph) % 1;
        attr(f.el, 'cx', -184 + f.dx);
        attr(f.el, 'cy', lerp(108, -88, p));
        op(f.el, Math.sin(p * Math.PI));
      });
      phFlow.forEach(f => {
        const p = ((t * 0.48) + f.ph) % 1;
        attr(f.el, 'x', f.up ? 114 : 156);
        attr(f.el, 'y', f.up ? lerp(100, -88, p) : lerp(-88, 100, p));
        op(f.el, Math.sin(p * Math.PI));
      });
      if (sXy) setText(pipeFoot, 'Lignin stops xylem collapsing under suction · Pits allow sideways flow');
      else if (sPh) setText(pipeFoot, 'Companion cells supply ATP energy for active loading into sieve tubes');
      else setText(pipeFoot, 'Translocation: sucrose & amino acids travel BOTH ways (source → sink)');
    }
    if (t >= at('rootstem') && t <= end('leafvein') + 0.3) {
      const sLeaf = t >= at('leafvein') - 0.05;
      op(bRoot, sLeaf ? 0.42 : 1);
      op(bStem, sLeaf ? 0.42 : 1);
      op(bLeaf, sLeaf ? 1 : 0.45);
      setText(mapFoot, sLeaf
        ? 'Leaf vein: Xylem UPPER, Phloem LOWER — water evaporates upward from above!'
        : 'Root: central star (resists tension) · Stem: outer ring (resists bending)');
    }
  };
});
