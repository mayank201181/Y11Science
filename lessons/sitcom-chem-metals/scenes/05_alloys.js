/* Scene 5: Alloys, metal uses & recycling.
   SHOWPIECE 5A: Animated Pure Metal vs Alloy Lattice Comparator — pure metal layers smoothly glide right under force,
   while Alloy lattice hits larger/smaller foreign atoms and JAMS SOLID ("LAYERS JAMMED!").
   SHOWPIECE 5B: Animated Recycling Energy Meter (~100% Ore Electrolysis vs ~5% Recycled Al = ~95% SAVED!)
   + Magnetic Steel Separator! */
scene('alloys', S => {
  const { at, end, mid } = S;
  const d = sci11Director(S);

  d.add('room', sci11Room(d.bg));
  d.add('stage', sci11StageBg(d.bg));
  d.who('rohan'); d.who('dr_patel'); d.who('mole'); d.who('joule'); d.who('cell');

  // 1. Alloy Definition Card ('alloydef')
  const cDef = sci11Card(d.fg,
    '**WHAT IS AN ALLOY?**\n• A **MIXTURE** (NEVER a compound!) of a metal with one or more other elements (metals or non-metals)\n• **Variable composition** (e.g. steel can hold 0.1–1.5% carbon)\n• Engineered to boost **hardness, strength, or corrosion resistance**!',
    { w: 710, size: 23, tab: 'MIXTURE, NOT COMPOUND', tabCol: '#5B21B6', stroke: SCI11.violet, boldFill: '#FFE45C' });

  // 2. SHOWPIECE 5A: Animated Pure Metal vs Alloy Lattice Comparator ('whyhard')
  const latG = G(d.fg);
  E('rect', { x: -358, y: -236, width: 716, height: 472, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.gold, 'stroke-width': 4 }, latG);
  T(latG, 0, -196, 'WHY ALLOYS ARE HARDER THAN PURE METALS', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left panel: PURE METAL (layers slide cleanly!)
  E('rect', { x: -336, y: -162, width: 324, height: 312, rx: 16, fill: 'rgba(56,189,248,0.08)', stroke: '#38BDF8', 'stroke-width': 2.8 }, latG);
  T(latG, -174, -128, 'PURE METAL', { size: 19, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  const pureTopRow = G(latG);
  for (let c = 0; c < 4; c++) E('circle', { cx: -282 + c * 56, cy: -74, r: 22, fill: ball('#38BDF8', '#0284C7'), stroke: '#E0F2FE', 'stroke-width': 2 }, pureTopRow);
  for (let r = 1; r < 3; r++) {
    for (let c = 0; c < 4; c++) E('circle', { cx: -282 + c * 56, cy: -74 + r * 54, r: 22, fill: ball('#38BDF8', '#0284C7'), stroke: '#E0F2FE', 'stroke-width': 2 }, latG);
  }
  arrow(latG, -322, -74, -296, -74, { color: '#56D69B', sw: 5, head: 12 });
  T(latG, -174, 92, 'Same-sized ions → layers SLIDE!', { size: 15.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(latG, -174, 124, 'SOFT & MALLEABLE', { size: 17, weight: 800, anchor: 'middle', fill: '#CBD5E1' });

  // Right panel: ALLOY (different-sized atoms jam layers!)
  E('rect', { x: 12, y: -162, width: 324, height: 312, rx: 16, fill: 'rgba(245,183,49,0.08)', stroke: '#F5B731', 'stroke-width': 2.8 }, latG);
  T(latG, 174, -128, 'ALLOY (MIXED ATOM SIZES)', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const alloyTopRow = G(latG);
  const aAtomsTop = [[68, -74, 21, '#38BDF8', '#0284C7'], [126, -74, 21, '#38BDF8', '#0284C7'], [190, -72, 30, '#F5B731', '#B45309'], [258, -74, 21, '#38BDF8', '#0284C7']];
  aAtomsTop.forEach(([ax, ay, ar, c1, c2]) => E('circle', { cx: ax, cy: ay, r: ar, fill: ball(c1, c2), stroke: '#FFFFFF', 'stroke-width': 2 }, alloyTopRow));
  const aAtomsBot = [
    [68, -16, 21, '#38BDF8', '#0284C7'], [118, -18, 13, '#FB7185', '#BE123C'], [178, -12, 21, '#38BDF8', '#0284C7'], [240, -16, 21, '#38BDF8', '#0284C7'],
    [68, 38, 21, '#38BDF8', '#0284C7'], [126, 38, 21, '#38BDF8', '#0284C7'], [184, 38, 21, '#38BDF8', '#0284C7'], [250, 34, 28, '#F5B731', '#B45309'],
  ];
  aAtomsBot.forEach(([ax, ay, ar, c1, c2]) => E('circle', { cx: ax, cy: ay, r: ar, fill: ball(c1, c2), stroke: '#FFFFFF', 'stroke-width': 2 }, latG));
  arrow(latG, 22, -74, 48, -74, { color: '#EF4444', sw: 5, head: 12 });
  T(latG, 174, 92, 'Different-sized atoms DISTORT layers!', { size: 15, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(latG, 174, 124, 'HARD & STRONG', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const jamStamp = sci11Stamp(latG, 'LAYERS JAMMED!', '#EF4444');
  tr(jamStamp, 174, -18, 0.42);

  E('rect', { x: -336, y: 168, width: 672, height: 50, rx: 12, fill: 'rgba(86,214,155,0.14)', stroke: '#56D69B', 'stroke-width': 2.2 }, latG);
  T(latG, 0, 200, 'MARK-SCHEME KEY: Different-sized atoms distort lattice → layers CANNOT slide!', { size: 17, weight: 800, anchor: 'middle', fill: '#56D69B' });

  // 3. The Big Four Exam Alloys ('bigfour')
  const fG = G(d.fg);
  E('rect', { x: -355, y: -222, width: 710, height: 444, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.accent, 'stroke-width': 4 }, fG);
  T(fG, 0, -180, 'THE BIG FOUR IGCSE ALLOYS — COMPOSITION & USES', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const aTiles = [
    [-168, -68, 'STEEL  (Fe + 0.1–1.5% C)', 'Mild (~0.25% C): car bodies, wire\nHigh-C (~1.5%): hard cutting tools', '#38BDF8'],
    [168, -68, 'STAINLESS STEEL (Fe+Cr+Ni)', 'Corrosion-resistant!\nCutlery & surgical instruments', '#56D69B'],
    [-168, 78, 'BRASS  (Cu + Zn)', 'Harder than Cu or Zn\nMusical instruments, taps, fittings', '#F5B731'],
    [168, 78, 'BRONZE  (Cu + Sn)', 'Very hard & tough\nStatues, ship propellers, bearings', '#FB923C'],
  ];
  aTiles.forEach(([cx, cy, hd, bd, col]) => {
    E('rect', { x: cx - 156, y: cy - 58, width: 312, height: 118, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.6 }, fG);
    T(fG, cx, cy - 26, hd, { size: 16, weight: 800, anchor: 'middle', fill: col });
    bd.split('\n').forEach((ln, k) => T(fG, cx, cy + 8 + k * 28, ln, { size: 15, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB }));
  });
  T(fG, 0, 184, 'Don’t confuse Brass (Cu + Zn) with Bronze (Cu + Sn) or Mild vs Stainless steel!', { size: 16, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });

  // 4. Aluminium Uses & LOW DENSITY Warning ('uses_al')
  const alU = G(d.fg);
  E('rect', { x: -355, y: -228, width: 710, height: 456, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.sky, 'stroke-width': 4 }, alU);
  T(alU, 0, -186, 'ALUMINIUM — LINK EVERY USE TO A SCIENTIFIC PROPERTY', { size: 18.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const alRows = [
    [-116, 'LOW DENSITY', 'Aircraft fuselages & bicycle frames', '#38BDF8'],
    [-38, 'CONDUCTOR + LOW DENSITY', 'Overhead power cables (with steel core)', '#56D69B'],
    [40, 'CORROSION RESISTANT', 'Al₂O₃ oxide skin → drink cans & packaging', '#A78BFA'],
    [118, 'MALLEABLE & DUCTILE', 'Rolled into thin kitchen foil', '#F5B731'],
  ];
  alRows.forEach(([y, prop, use, col]) => {
    E('rect', { x: -324, y: y - 30, width: 648, height: 62, rx: 12, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.4 }, alU);
    T(alU, -306, y + 6, prop, { size: 15, weight: 800, fill: col });
    T(alU, -46, y + 6, use, { size: 15.5, weight: 700, fill: '#F8FAFC', font: FB });
  });
  const densChip = chip(alU, 'EXAM RULE: SAY "LOW DENSITY" — "LIGHT" SCORES ZERO!', { size: 17, h: 42, fill: '#991B1B', stroke: '#EF4444', sw: 2.5, color: '#FFFFFF' });
  tr(densChip, 0, 188);

  // 5. Copper & Iron/Steel Uses ('uses_cu_fe')
  const cfCmp = sci11Compare(d.fg,
    { title: 'COPPER (Cu) USES', col: '#F59E0B', body: '• **Excellent electrical conductor** → building wiring\n• **Good thermal conductor** → saucepan bases\n• **Malleable & unreactive with water** → plumbing pipes' },
    { title: 'IRON & STEEL USES', col: SCI11.sky, body: '• Pure iron is soft → converted to **steel**\n• **Strong & cheap** → bridges, girders, railway lines\n• **Magnetic** → electromagnet & transformer cores' },
    { w: 720 });

  // 6. SHOWPIECE 5B: Recycling Energy Gauge + Magnetic Steel Sorting ('recycle')
  const recG = G(d.fg);
  E('rect', { x: -356, y: -236, width: 712, height: 472, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.emerald, 'stroke-width': 4 }, recG);
  T(recG, 0, -196, 'RECYCLING METALS — ENERGY, ORES & ENVIRONMENT', { size: 19.5, weight: 800, anchor: 'middle', fill: '#56D69B' });

  // Bar 1: Extracting Al from Bauxite = 100%
  T(recG, -322, -138, 'Extracting Al from bauxite ore (electrolysis):', { size: 16, weight: 700, fill: '#FCA5A5', font: FB });
  const mOre = meter(recG, { w: 410, h: 32, color: '#EF4444' }); tr(mOre, -322, -124);
  T(recG, 108, -100, '100% ENERGY', { size: 18, weight: 800, fill: '#FCA5A5' });

  // Bar 2: Recycling Al = ~5% (~95% saved!)
  T(recG, -322, -52, 'Recycling aluminium cans & scrap:', { size: 16, weight: 700, fill: '#56D69B', font: FB });
  const mRec = meter(recG, { w: 410, h: 32, color: '#56D69B' }); tr(mRec, -322, -38);
  const saveChip = chip(recG, '~5% USED · ~95% SAVED!', { size: 15, h: 36, fill: '#14532D', stroke: '#56D69B', sw: 2.5, color: '#FFFFFF' });
  tr(saveChip, 198, -22);

  // Magnetic steel sorting icon + 3 exam pillars
  const mag = magnet(recG, 92, 34, { labels: true }); tr(mag, -225, 92);
  T(recG, -225, 146, 'Magnetic Steel', { size: 16, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(recG, -225, 170, 'Most recycled metal!', { size: 14, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  const pillars = [
    [54, '1. ENERGY & COST', 'Huge electricity & fuel savings (~95% for Al)', '#FFE45C'],
    [118, '2. FINITE ORES', 'Conserves limited Earth metal ore reserves', '#38BDF8'],
    [182, '3. ENVIRONMENT', 'Cuts CO₂ emissions, mining & landfill waste', '#56D69B'],
  ];
  pillars.forEach(([y, hd, bd, col]) => {
    E('rect', { x: -116, y: y - 26, width: 444, height: 52, rx: 12, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.2 }, recG);
    T(recG, -98, y - 4, hd, { size: 15, weight: 800, fill: col });
    T(recG, -98, y + 18, bd, { size: 14.5, weight: 700, fill: '#F8FAFC', font: FB });
  });

  d.shot(0, { set: 'room', cast: { mole: { x: 205, y: 475, s: 0.96, mood: 'smug' } } })
    .shot(at('whyhard') - 0.05, { set: 'stage', cast: { joule: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('bigfour') - 0.05, { set: 'room', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('uses_al') - 0.05, { conf: 'rohan', cast: { rohan: { x: 245, y: 455, s: 1.0, mood: 'happy' } } })
    .shot(at('uses_cu_fe') - 0.05, { set: 'room', cast: { mole: { x: 205, y: 475, s: 0.96, mood: 'smug' } } })
    .shot(at('recycle') - 0.05, { set: 'stage', cast: { cell: { x: 205, y: 475, s: 0.96, mood: 'happy' } } });

  d.shake(mid('whyhard', 0.55), 7);

  d.pop(cDef, at('alloydef') + 0.05, end('alloydef') + 0.2, 780, 365);
  d.pop(latG, at('whyhard') + 0.05, end('whyhard') + 0.2, 780, 388);
  d.pop(fG, at('bigfour') + 0.05, end('bigfour') + 0.2, 780, 384);
  d.pop(alU, at('uses_al') + 0.05, end('uses_al') + 0.2, 785, 386);
  d.pop(cfCmp, at('uses_cu_fe') + 0.05, end('uses_cu_fe') + 0.2, 780, 375);
  d.pop(recG, at('recycle') + 0.05, end('recycle') + 0.3, 780, 388);

  return t => {
    d.upd(t);
    if (t >= at('whyhard') && t <= end('whyhard') + 0.3) {
      // Pure metal top row glides smoothly back and forth
      const slide = wave(t, 2.2) * 34;
      tr(pureTopRow, slide, 0);
      // Alloy top row nudges 4px then jams!
      const nudge = Math.sin(t * 10) * 2.5;
      tr(alloyTopRow, nudge, 0);
      if (t >= mid('whyhard', 0.52)) jamStamp.set(P(t, mid('whyhard', 0.52), 0.35, linear));
      else op(jamStamp, 0);
    }
    if (t >= at('recycle') && t <= end('recycle') + 0.35) {
      const p1 = P(t, at('recycle') + 0.2, 1.1);
      mOre.set(p1);
      mRec.set(p1 * 0.08); // ~5% visible sliver
      op(saveChip, P(t, mid('recycle', 0.3), 0.35, pop));
      tr(mag, -225, 92 + Math.sin(t * 3.5) * 6);
    }
  };
});
