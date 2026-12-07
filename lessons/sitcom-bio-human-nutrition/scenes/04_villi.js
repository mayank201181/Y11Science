/* Scene 4: Ileum villi adaptations, capillary vs lacteal absorption, hepatic portal vein,
   assimilation, glycogen blood-glucose control, and liver deamination.
   Bespoke showpieces: Cross-Section of an Ileum Villus with Capillary & Lacteal absorption arrows,
   and Hepatic Portal Vein -> Liver Processing Hub. */
scene('villi', S => {
  const { at, end, mid } = S;
  const d = sci11Director(S);

  d.add('stage', sci11StageBg(d.bg));
  d.add('room', sci11Room(d.bg));
  d.who('rohan'); d.who('dr_patel'); d.who('cell'); d.who('mole');

  // 1. Tennis-Court Surface Area Zoom ('area')
  const areaPanel = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.emerald, 'stroke-width': 4 }, areaPanel);
  T(areaPanel, 0, -180, 'THE ILEUM — THREE LEVELS OF FOLDING', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const levels = [
    ['1. Circular folds', '6 m small intestine', '#38BDF8', -222],
    ['2. Finger-like Villi', 'Millions along wall', '#56D69B', 0],
    ['3. Microvilli', 'Brush border on cells', '#F5B731', 222],
  ];
  const lvlEls = levels.map(([hd, sub, col, cx]) => {
    const g = G(areaPanel); tr(g, cx, -82);
    E('rect', { x: -98, y: -56, width: 196, height: 112, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 3 }, g);
    T(g, 0, -14, hd, { size: 19, weight: 800, anchor: 'middle', fill: col });
    T(g, 0, 22, sub, { size: 16.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
    return g;
  });
  arrow(areaPanel, -120, -82, -100, -82, { color: '#FFE45C', width: 4, head: 11 });
  arrow(areaPanel, 100, -82, 120, -82, { color: '#FFE45C', width: 4, head: 11 });
  E('rect', { x: -305, y: 12, width: 610, height: 116, rx: 18, fill: 'rgba(20,83,45,0.55)', stroke: '#56D69B', 'stroke-width': 3.5 }, areaPanel);
  T(areaPanel, 0, 62, '≈ 200 m² ABSORPTIVE SURFACE AREA', { size: 30, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(areaPanel, 0, 102, 'Size of a tennis court — **400×** a smooth 0.5 m² tube!', { size: 20, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB });
  T(areaPanel, 0, 178, 'Huge surface area → far faster diffusion & active transport of a meal', { size: 18.5, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });

  // 2. Showpiece 1: Cross-Section of an Ileum Villus ('villus', 'blood', 'lacteal')
  const villusPanel = G(d.fg);
  E('rect', { x: -355, y: -235, width: 710, height: 470, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.sky, 'stroke-width': 4 }, villusPanel);
  const vHead = T(villusPanel, 0, -192, 'CROSS-SECTION OF AN ILEUM VILLUS', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left half: Detailed Villus cross-section centred around x = -145
  const vGeo = G(villusPanel); tr(vGeo, -148, 22);
  // Villus body fill
  E('path', { d: 'M-112,152 L-112,-28 Q-112,-142 0,-152 Q112,-142 112,-28 L112,152 Z', fill: '#143646', stroke: '#38BDF8', 'stroke-width': 12 }, vGeo);
  // Individual 1-cell-thick epithelial borders along curve
  const epiMarks = [[-112, 105], [-112, 48], [-112, -10], [-95, -75], [-54, -124], [0, -152], [54, -124], [95, -75], [112, -10], [112, 48], [112, 105]];
  epiMarks.forEach(([x, y]) => E('circle', { cx: x, cy: y, r: 3.5, fill: '#BAE6FD' }, vGeo));
  // Brush border microvilli bristles along top dome
  const mvG = G(vGeo);
  for (let i = -5; i <= 5; i++) {
    const a = -Math.PI / 2 + i * 0.22;
    const x1 = Math.cos(a) * 108, y1 = -32 + Math.sin(a) * 124;
    const x2 = Math.cos(a) * 126, y2 = -32 + Math.sin(a) * 144;
    E('line', { x1, y1, x2, y2, stroke: '#56D69B', 'stroke-width': 3.5, 'stroke-linecap': 'round' }, mvG);
  }
  // Crimson Blood Capillary loop inside villus
  const capPath = E('path', { d: 'M-62,150 L-62,-44 Q-62,-104 0,-112 Q62,-104 62,-44 L62,150', fill: 'none', stroke: '#EF4444', 'stroke-width': 13, 'stroke-linecap': 'round' }, vGeo);
  // Central Violet Lacteal (lymph vessel)
  const lacPath = E('path', { d: 'M0,150 L0,-76', fill: 'none', stroke: '#A78BFA', 'stroke-width': 20, 'stroke-linecap': 'round' }, vGeo);
  E('path', { d: 'M0,150 L0,-76', fill: 'none', stroke: '#DDD6FE', 'stroke-width': 6, 'stroke-linecap': 'round', opacity: 0.45 }, vGeo);
  // Animated absorption arrows + nutrient particles
  const gluDots = G(vGeo);
  const gBalls = [];
  for (let i = 0; i < 4; i++) {
    const b = E('circle', { r: 7.5, fill: '#FFE45C', stroke: '#B45309', 'stroke-width': 2 }, gluDots);
    gBalls.push({ b, y: -60 + i * 52, ph: i * 0.25 });
  }
  const fatDots = G(vGeo);
  const fBalls = [];
  for (let i = 0; i < 4; i++) {
    const b = E('circle', { r: 8, fill: '#FB923C', stroke: '#FFFFFF', 'stroke-width': 2 }, fatDots);
    fBalls.push({ b, y: -46 + i * 48, ph: i * 0.25 });
  }
  T(vGeo, -144, -142, 'Microvilli', { size: 16.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(vGeo, -62, 174, 'Capillary', { size: 16, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(vGeo, 40, 174, 'Lacteal', { size: 16, weight: 800, anchor: 'middle', fill: '#C4B5FD' });

  // Right half: Dynamic adaptation cards switching across villus / blood / lacteal
  const vInfo1 = G(villusPanel);
  const ficks = [
    ['1. HUGE SURFACE AREA', 'Villi + microvilli\n(brush border)', '#56D69B', -102],
    ['2. SHORT DIFFUSION PATH', 'Single epithelial cell layer\n(only 1 cell thick)', '#38BDF8', 0],
    ['3. STEEP GRADIENT', 'Capillaries + rhythmic\nvillus movement', '#FFE45C', 102],
  ];
  ficks.forEach(([hd, bd, col, y]) => {
    E('rect', { x: 24, y: y - 42, width: 310, height: 88, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.5 }, vInfo1);
    T(vInfo1, 40, y - 16, hd, { size: 17, weight: 800, fill: col });
    T(vInfo1, 40, y + 10, bd, { size: 15.5, weight: 700, fill: '#F8FAFC', font: FB, lh: 20 });
  });

  const vInfo2 = G(villusPanel);
  E('rect', { x: 24, y: -136, width: 310, height: 292, rx: 16, fill: 'rgba(239,68,68,0.14)', stroke: '#EF4444', 'stroke-width': 3 }, vInfo2);
  T(vInfo2, 179, -98, 'BLOOD CAPILLARIES', { size: 21, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(vInfo2, 179, -62, 'Absorb **glucose** & **amino acids**', { size: 17.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(vInfo2, 179, -20, '• Rapid blood flow maintains\n   a **steep concentration gradient**', { size: 17, weight: 700, anchor: 'middle', fill: '#E2E8F0', boldFill: '#56D69B', font: FB, lh: 24 });
  E('rect', { x: 42, y: 38, width: 274, height: 96, rx: 12, fill: 'rgba(245,183,49,0.18)', stroke: '#F5B731', 'stroke-width': 2.5 }, vInfo2);
  T(vInfo2, 179, 68, 'ACTIVE TRANSPORT (ATP)', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(vInfo2, 179, 96, 'Pumps remaining glucose uphill\n(mitochondria supply ATP!)', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FEF3C7', font: FB, lh: 21 });

  const vInfo3 = G(villusPanel);
  E('rect', { x: 24, y: -136, width: 310, height: 292, rx: 16, fill: 'rgba(139,92,246,0.16)', stroke: '#A78BFA', 'stroke-width': 3 }, vInfo3);
  T(vInfo3, 179, -98, 'CENTRAL LACTEAL (LYMPH)', { size: 20, weight: 800, anchor: 'middle', fill: '#DDD6FE' });
  T(vInfo3, 179, -58, 'Absorbs **fatty acids + glycerol**', { size: 17.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FDBA74', font: FB });
  T(vInfo3, 179, -18, '• Reassembled into triglycerides\n• Packaged into **chylomicrons**\n• Lymph vessel → bloodstream', { size: 16.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', boldFill: '#FFE45C', font: FB, lh: 25 });
  const trapLac = chip(vInfo3, 'NEVER put glucose in lacteal!', { size: 17, fill: '#991B1B', stroke: '#FF6B6B', sw: 2.5, color: '#FECACA' });
  tr(trapLac, 179, 114);

  // 3. Showpiece 2: Hepatic Portal Vein -> Liver Processing Hub ('portal'..'liver2')
  const liverPanel = G(d.fg);
  E('rect', { x: -355, y: -235, width: 710, height: 470, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.gold, 'stroke-width': 4 }, liverPanel);
  T(liverPanel, 0, -192, 'HEPATIC PORTAL VEIN & THE LIVER (ASSIMILATION)', { size: 22.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Top Flow Diagram
  E('rect', { x: -328, y: -152, width: 136, height: 76, rx: 12, fill: 'rgba(34,197,94,0.18)', stroke: '#56D69B', 'stroke-width': 2.5 }, liverPanel);
  T(liverPanel, -260, -118, 'ILEUM', { size: 19, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(liverPanel, -260, -94, 'Glucose + AA', { size: 15, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  arrow(liverPanel, -188, -114, -76, -114, { color: '#EF4444', width: 6, head: 15 });
  T(liverPanel, -132, -134, 'Hepatic', { size: 15, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(liverPanel, -132, -92, 'portal vein', { size: 15, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  E('rect', { x: -72, y: -156, width: 176, height: 84, rx: 16, fill: 'rgba(245,158,11,0.22)', stroke: '#F5B731', 'stroke-width': 3.5 }, liverPanel);
  T(liverPanel, 16, -118, 'LIVER', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(liverPanel, 16, -90, 'Processing factory', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FEF3C7', font: FB });
  arrow(liverPanel, 110, -114, 182, -114, { color: '#38BDF8', width: 5, head: 14 });
  E('rect', { x: 186, y: -152, width: 142, height: 76, rx: 12, fill: 'rgba(56,189,248,0.16)', stroke: '#38BDF8', 'stroke-width': 2.5 }, liverPanel);
  T(liverPanel, 257, -118, 'BODY CELLS', { size: 18, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(liverPanel, 257, -94, 'Assimilation', { size: 15, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  // Animated blood pulse dot along hepatic portal vein
  const hpvDot = E('circle', { r: 7.5, fill: '#FFE45C', stroke: '#EF4444', 'stroke-width': 2.5 }, liverPanel);

  // Lower spotlight box (5 sub-layers for portal / assim / glyc / deam / liver2)
  const lSub = [];
  const mkBox = (stroke, build) => {
    const g = G(liverPanel);
    E('rect', { x: -328, y: -42, width: 656, height: 244, rx: 16, fill: 'rgba(255,255,255,0.05)', stroke, 'stroke-width': 3 }, g);
    build(g);
    lSub.push(g);
  };
  mkBox('#EF4444', g => {
    T(g, 0, 12, 'WHY IS THE HEPATIC PORTAL VEIN UNUSUAL?', { size: 22, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
    T(g, 0, 58, '• Normal veins run from one organ back to the heart', { size: 19, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
    T(g, 0, 96, '• The **hepatic portal vein** links **two capillary beds** (gut → liver)', { size: 19, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
    T(g, 0, 134, '• Lets the **liver** regulate glucose & amino acids BEFORE circulation!', { size: 19, weight: 700, anchor: 'middle', fill: '#56D69B', boldFill: '#FFE45C', font: FB });
  });
  mkBox('#38BDF8', g => {
    T(g, 0, 10, 'ABSORPTION  vs  ASSIMILATION', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    E('rect', { x: -306, y: 34, width: 294, height: 146, rx: 12, fill: 'rgba(34,197,94,0.14)', stroke: '#56D69B', 'stroke-width': 2.5 }, g);
    T(g, -159, 68, 'ABSORPTION', { size: 20, weight: 800, anchor: 'middle', fill: '#56D69B' });
    T(g, -159, 106, 'Nutrients cross gut wall\ninto **blood** or **lymph**', { size: 18, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB, lh: 26 });
    E('rect', { x: 12, y: 34, width: 294, height: 146, rx: 12, fill: 'rgba(56,189,248,0.14)', stroke: '#38BDF8', 'stroke-width': 2.5 }, g);
    T(g, 159, 68, 'ASSIMILATION', { size: 20, weight: 800, anchor: 'middle', fill: '#38BDF8' });
    T(g, 159, 102, 'Body cells take up & **USE**\nnutrients (respiration,\nproteins, cell membranes)', { size: 17, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB, lh: 24 });
  });
  mkBox('#56D69B', g => {
    T(g, 0, 10, 'LIVER JOB 1: BLOOD GLUCOSE HOMEOSTASIS', { size: 22, weight: 800, anchor: 'middle', fill: '#56D69B' });
    T(g, 0, 62, '**Excess glucose**  ⇄  **GLYCOGEN** (insoluble, branched store)', { size: 21, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });
    T(g, 0, 106, '• High blood glucose (after meal) → **insulin** helps liver store **glycogen**', { size: 18, weight: 700, anchor: 'middle', fill: '#E2E8F0', boldFill: '#56D69B', font: FB });
    T(g, 0, 140, '• Low blood glucose → glycogen broken back down to glucose', { size: 18, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
    T(g, 0, 178, 'TRAP: Animals store **GLYCOGEN** — NEVER "starch"!', { size: 19, weight: 800, anchor: 'middle', fill: '#FF6B6B', boldFill: '#FFE45C', font: FB });
  });
  mkBox('#A78BFA', g => {
    T(g, 0, 10, 'LIVER JOB 2: DEAMINATION OF EXCESS AMINO ACIDS', { size: 21, weight: 800, anchor: 'middle', fill: '#DDD6FE' });
    T(g, 0, 56, 'Surplus amino acids **CANNOT be stored** in the body!', { size: 19, weight: 800, anchor: 'middle', fill: '#FECACA', boldFill: '#FFE45C', font: FB });
    T(g, 0, 98, '• **Nitrogen amino group** → converted to **UREA** in the liver', { size: 18.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#C4B5FD', font: FB });
    T(g, 0, 134, '• **Urea** travels in blood → **EXCRETED by the KIDNEYS** in urine', { size: 18.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#56D69B', font: FB });
    T(g, 0, 172, '• Remaining carbon part → respired for energy or stored as fat/glycogen', { size: 16, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });
  });
  mkBox('#F5B731', g => {
    T(g, 0, 8, 'FOUR MORE ESSENTIAL LIVER ROLES', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    const four = [
      ['Plasma proteins', 'Fibrinogen (clotting) & albumin', '#38BDF8', -154, 62],
      ['Nutrient storage', 'Iron + Vitamins A & D', '#56D69B', 154, 62],
      ['Old red blood cells', 'Save iron · Pigment → BILE!', '#F59E0B', -154, 144],
      ['Detoxification', 'Breaks down alcohol & toxins', '#FB7185', 154, 144],
    ];
    four.forEach(([hd, bd, col, cx, cy]) => {
      E('rect', { x: cx - 144, y: cy - 30, width: 288, height: 68, rx: 10, fill: 'rgba(15,23,42,0.85)', stroke: col, 'stroke-width': 2 }, g);
      T(g, cx, cy - 4, hd, { size: 18, weight: 800, anchor: 'middle', fill: col });
      T(g, cx, cy + 22, bd, { size: 15.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });
    });
  });

  d.shot(0, { set: 'stage', cast: { cell: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('villus') - 0.05, { set: 'stage', cast: { cell: { x: 205, y: 475, s: 0.96, mood: 'smug' } } })
    .shot(at('blood') - 0.05, { set: 'stage', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('lacteal') - 0.05, { set: 'stage', cast: { mole: { x: 205, y: 475, s: 0.96, mood: 'annoyed' } } })
    .shot(at('portal') - 0.05, { conf: 'rohan', cast: { rohan: { x: 245, y: 455, s: 1.0, mood: 'happy' } } })
    .shot(at('assim') - 0.05, { set: 'stage', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('glyc') - 0.05, { set: 'stage', cast: { cell: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('deam') - 0.05, { set: 'stage', cast: { mole: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('liver2') - 0.05, { set: 'stage', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'happy' } } });

  d.pop(areaPanel, at('area') + 0.05, end('area') + 0.2, 780, 385);
  d.pop(villusPanel, at('villus') + 0.05, end('lacteal') + 0.2, 780, 385);
  d.pop(liverPanel, at('portal') + 0.05, end('liver2') + 0.3, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('area') && t <= end('area') + 0.3) {
      lvlEls.forEach((el, i) => op(el, P(t, at('area') + 0.1 + i * 0.55, 0.35, pop)));
    }
    if (t >= at('villus') && t <= end('lacteal') + 0.3) {
      const isBlood = t >= at('blood') - 0.05 && t < at('lacteal') - 0.05;
      const isLac = t >= at('lacteal') - 0.05;
      op(vInfo1, (!isBlood && !isLac) ? 1 : 0);
      op(vInfo2, isBlood ? 1 : 0);
      op(vInfo3, isLac ? 1 : 0);
      op(gluDots, isBlood ? 1 : 0);
      op(fatDots, isLac ? 1 : 0);
      // Gentle rhythmic villus sway
      tr(vGeo, -148 + Math.sin(t * 2.2) * 3, 22);
      op(capPath, isLac ? 0.35 : 1);
      op(lacPath, isBlood ? 0.35 : 1);
      if (isBlood) {
        gBalls.forEach(({ b, y, ph }) => {
          const p = (t * 0.65 + ph) % 1;
          attr(b, 'cx', lerp(-148, -62, p));
          attr(b, 'cy', y);
        });
      }
      if (isLac) {
        fBalls.forEach(({ b, y, ph }) => {
          const p = (t * 0.6 + ph) % 1;
          attr(b, 'cx', lerp(138, 0, p));
          attr(b, 'cy', y);
        });
      }
    }
    if (t >= at('portal') && t <= end('liver2') + 0.3) {
      const p = (t * 0.75) % 1;
      attr(hpvDot, 'cx', lerp(-184, -80, p));
      attr(hpvDot, 'cy', -114);
      const idx = t >= at('liver2') - 0.05 ? 4 : t >= at('deam') - 0.05 ? 3 : t >= at('glyc') - 0.05 ? 2 : t >= at('assim') - 0.05 ? 1 : 0;
      lSub.forEach((g, i) => op(g, i === idx ? 1 : 0));
    }
  };
});
