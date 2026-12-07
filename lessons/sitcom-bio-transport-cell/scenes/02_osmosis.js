/* Scene 2: Osmosis & water potential.
   Exact 3-part osmosis card, Bespoke Partially Permeable Membrane (PPM) Chamber (water passes pores,
   large purple sucrose bounces back), Water Potential (Ψ, kPa) Number Line (0 kPa -> -400 -> -800 kPa),
   Animated Visking Tubing Osmometer with rising capillary level, and Starch vs Glucose pore test. */
scene('osmosis', S => {
  const { at, end, mid } = S;
  const d = sci11Director(S);

  d.add('room', sci11Room(d.bg));
  d.add('stage', sci11StageBg(d.bg));
  d.who('rohan'); d.who('dr_patel'); d.who('cell'); d.who('mole');

  // 1. Exact 3-Part Osmosis Definition Card ('def')
  const cDef = sci11Card(d.fg,
    '**OSMOSIS — THREE MANDATORY MARK-SCHEME PHRASES:**\n1. Net movement of **WATER MOLECULES**\n2. From **higher water potential** → **lower water potential**\n3. Through a **partially permeable membrane**  (Passive · 0 ATP)',
    { w: 720, size: 25, tab: 'WATER ONLY', tabCol: '#0284C7', stroke: SCI11.sky, boldFill: '#FFE45C' });

  // 2. Bespoke Partially Permeable Membrane (PPM) Chamber ('ppm')
  const gPPM = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.sky, 'stroke-width': 4 }, gPPM);
  T(gPPM, 0, -184, 'PARTIALLY PERMEABLE MEMBRANE — SIZE-SELECTIVE PORES', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Left chamber (dilute) & Right chamber (concentrated)
  E('rect', { x: -315, y: -145, width: 290, height: 265, rx: 14, fill: 'rgba(56,189,248,0.12)', stroke: '#38BDF8', 'stroke-width': 3 }, gPPM);
  E('rect', { x: 25, y: -145, width: 290, height: 265, rx: 14, fill: 'rgba(167,139,250,0.12)', stroke: '#A78BFA', 'stroke-width': 3 }, gPPM);
  // Central membrane bar with 4 tiny pores
  E('rect', { x: -16, y: -145, width: 32, height: 265, rx: 6, fill: '#334155', stroke: '#F5B731', 'stroke-width': 3 }, gPPM);
  [-92, -32, 28, 88].forEach(py => {
    E('rect', { x: -17, y: py - 8, width: 34, height: 16, rx: 4, fill: '#0C1826' }, gPPM);
  });
  T(gPPM, 0, -152, 'PPM', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Small water molecules gliding through pores left -> right
  const wMols = [];
  [-92, -32, 28, 88].forEach((py, idx) => {
    wMols.push({ el: E('circle', { r: 7, fill: ball('#38BDF8', '#0284C7'), stroke: '#FFFFFF', 'stroke-width': 1.5 }, gPPM), py, ph: idx * 0.25 });
  });
  // Extra static-jiggling water dots on left & few on right
  const rr = rng(88);
  const bgW = [];
  for (let i = 0; i < 12; i++) {
    const x = i < 9 ? (-290 + rr() * 235) : (55 + rr() * 230);
    const y = -125 + rr() * 225;
    bgW.push({ el: E('circle', { r: 6.5, fill: '#38BDF8', opacity: 0.85 }, gPPM), x, y, ph: rr() * TAU });
  }
  // Large sucrose hexagons on right bouncing off membrane pores
  const sucG = [];
  [[105, -62], [225, -80], [160, 22], [250, 74], [95, 78]].forEach(([x, y], i) => {
    const h = G(gPPM);
    E('polygon', { points: '0,-20 17,-10 17,10 0,20 -17,10 -17,-10', fill: '#8B5CF6', stroke: '#DDD6FE', 'stroke-width': 2.5 }, h);
    T(h, 0, 5, 'S', { size: 14, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    sucG.push({ el: h, x, y, ph: i * 1.1 });
  });
  arrow(gPPM, -65, -2, 65, -2, { color: '#56D69B', width: 6, head: 18 });
  T(gPPM, -170, 150, 'DILUTE (High WP)', { size: 21, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(gPPM, 170, 150, 'CONCENTRATED (Low WP)', { size: 21, weight: 800, anchor: 'middle', fill: '#C4B5FD' });
  T(gPPM, 0, 192, 'Small **water** fits through pores · Large **sucrose / starch** blocked!', { size: 21, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });

  // 3. Bespoke Water Potential Number Line (wp + numline)
  const gWP = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.violet, 'stroke-width': 4 }, gWP);
  const wpHead = T(gWP, 0, -178, 'WATER POTENTIAL (Ψ, kPa) — PURE WATER = 0 kPa', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Sloped number line from top-left (0 kPa) down to bottom-right (-800 kPa)
  E('line', { x1: -275, y1: -72, x2: 275, y2: 52, stroke: '#94A3B8', 'stroke-width': 6, 'stroke-linecap': 'round' }, gWP);
  const marks = [
    [-255, -67, '0 kPa', 'Pure water\n(HIGHEST WP)', '#38BDF8'],
    [0, -10, '−400 kPa', 'Dilute solution\n(HIGHER WP)', '#56D69B'],
    [245, 45, '−800 kPa', 'Cell / conc.\n(LOWER WP)', '#FB7185'],
  ];
  marks.forEach(([x, y, val, sub, col]) => {
    E('circle', { cx: x, cy: y, r: 11, fill: col, stroke: '#FFFFFF', 'stroke-width': 3 }, gWP);
    T(gWP, x, y - 34, val, { size: 23, weight: 800, anchor: 'middle', fill: col });
    T(gWP, x, y + 36, sub, { size: 17, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB, lh: 22 });
  });
  const wpDrop = G(gWP);
  E('circle', { r: 14, fill: ball('#38BDF8', '#0284C7'), stroke: '#FFFFFF', 'stroke-width': 2.5 }, wpDrop);
  T(wpDrop, 0, 4, 'H₂O', { size: 10, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  const wpFlowArr = arrow(gWP, 45, -72, 225, -24, { color: '#56D69B', width: 5, head: 15, bend: -18 });
  const mythBadge = chip(gWP, '✗ NEVER SAY "SALT ATTRACTS WATER"  ·  HIGH WP → LOW WP!', { size: 18, fill: '#7F1D1D', stroke: '#FF6B6B', sw: 2.5, color: '#FCA5A5' });
  tr(mythBadge, 0, 178);
  const wpFoot = T(gWP, 0, 178, 'Adding solutes makes water potential **MORE NEGATIVE** (lower)', { size: 20, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });

  // 4. Bespoke Visking Tubing Osmometer with Rising Capillary Column (visking + rise)
  const gVisk = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.accent, 'stroke-width': 4 }, gVisk);
  T(gVisk, 0, -184, 'VISKING (DIALYSIS) TUBING OSMOMETER', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Beaker of distilled water
  const vBeak = beaker(gVisk, 250, 225, { level: 0.78, liquid: '#0EA5E9', opacity: 0.35 });
  tr(vBeak, -105, 42);
  // Visking bag inside beaker
  const vBag = E('ellipse', { cx: -105, cy: 76, rx: 44, ry: 60, fill: 'rgba(139,92,246,0.65)', stroke: '#F5B731', 'stroke-width': 4, 'stroke-dasharray': '7 4' }, gVisk);
  // Narrow glass capillary tube rising out of the bag
  E('rect', { x: -115, y: -152, width: 20, height: 175, rx: 4, fill: 'rgba(200,230,250,0.14)', stroke: '#CFE7F5', 'stroke-width': 3 }, gVisk);
  const capCol = E('rect', { x: -112, y: -10, width: 14, height: 32, rx: 2, fill: '#A78BFA' }, gVisk);
  const startMark = E('line', { x1: -118, y1: -10, x2: -82, y2: -10, stroke: '#94A3B8', 'stroke-width': 2.5 }, gVisk);
  T(gVisk, -76, -4, 'Start', { size: 17, weight: 700, anchor: 'start', fill: '#CBD5E1', font: FB });
  // Osmosis entry arrows into bag
  const vIn1 = arrow(gVisk, -206, 62, -154, 70, { color: '#56D69B', width: 4.5, head: 13 });
  const vIn2 = arrow(gVisk, -4, 62, -56, 70, { color: '#56D69B', width: 4.5, head: 13 });
  // Right-side clean explanatory steps
  E('rect', { x: 46, y: -136, width: 284, height: 276, rx: 16, fill: 'rgba(255,255,255,0.05)', stroke: '#2DD4BF', 'stroke-width': 2.5 }, gVisk);
  T(gVisk, 188, -96, 'WHY LEVEL RISES', { size: 22, weight: 800, anchor: 'middle', fill: '#2DD4BF' });
  T(gVisk, 68, -52, '• Outside: distilled water\n  (**0 kPa — higher WP**)', { size: 19, weight: 700, fill: '#BAE6FD', boldFill: '#FFE45C', font: FB, lh: 26 });
  T(gVisk, 68, 20, '• Inside: conc. sucrose\n  (**lower, negative WP**)', { size: 19, weight: 700, fill: '#DDD6FE', boldFill: '#FFE45C', font: FB, lh: 26 });
  T(gVisk, 68, 92, '• Water enters by osmosis\n  → **volume & column rise!**', { size: 19, weight: 700, fill: '#BBF7D0', boldFill: '#56D69B', font: FB, lh: 26 });
  T(gVisk, 0, 190, 'Large sucrose molecules CANNOT escape through Visking pores!', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  // 5. Starch + Glucose Visking Pore Test + Root Hair Note ('starch')
  const gStarch = sci11Compare(d.fg,
    { title: 'GLUCOSE (SMALL)', col: '#56D69B',
      body: 'Small enough to cross Visking pores into surrounding water.\n\n**Benedict\'s test (+ heat):**\nTurns **BRICK-RED** (positive!).' },
    { title: 'STARCH (LARGE)', col: '#F5B731',
      body: 'Too large to pass through partially permeable pores.\n\n**Iodine test outside:**\nStays **ORANGE-BROWN** (none!).' },
    { w: 720 });
  const rootChip = chip(gStarch, 'LIVING EXAMPLE: Root hair cells absorb soil water by OSMOSIS!', { size: 19, fill: '#14532D', stroke: '#56D69B', sw: 2.5, color: '#FFFFFF' });
  tr(rootChip, 0, 178);

  d.shot(0, { set: 'stage', cast: { cell: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('ppm') - 0.05, { set: 'stage', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('wp') - 0.05, { set: 'stage', cast: { mole: { x: 205, y: 475, s: 0.94, mood: 'happy' } } })
    .shot(at('numline') - 0.05, { conf: 'rohan', cast: { rohan: { x: 245, y: 455, s: 1.0, mood: 'smug' } } })
    .shot(at('visking') - 0.05, { set: 'stage', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('rise') - 0.05, { set: 'stage', cast: { cell: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('starch') - 0.05, { set: 'room', cast: { mole: { x: 205, y: 475, s: 0.94, mood: 'happy' } } });

  d.pop(cDef, at('def') + 0.05, end('def') + 0.2, 775, 370);
  d.pop(gPPM, at('ppm') + 0.05, end('ppm') + 0.2, 780, 385);
  d.pop(gWP, at('wp') + 0.05, end('numline') + 0.2, 780, 385);
  d.pop(gVisk, at('visking') + 0.05, end('rise') + 0.2, 780, 385);
  d.pop(gStarch, at('starch') + 0.06, end('starch') + 0.3, 780, 365);

  return t => {
    d.upd(t);
    if (t >= at('ppm') && t <= end('ppm') + 0.3) {
      wMols.forEach(w => {
        const f = ((t * 0.48 + w.ph) % 1);
        attr(w.el, 'cx', lerp(-115, 115, f));
        attr(w.el, 'cy', w.py);
      });
      bgW.forEach(w => {
        attr(w.el, 'cx', w.x + Math.sin(t * 2.5 + w.ph) * 6);
        attr(w.el, 'cy', w.y + Math.cos(t * 2.3 + w.ph) * 6);
      });
      sucG.forEach(s => {
        const bx = s.x + Math.sin(t * 2.4 + s.ph) * 14;
        tr(s.el, Math.max(46, bx), s.y + Math.cos(t * 1.9 + s.ph) * 7);
      });
    }
    if (t >= at('wp') && t <= end('numline') + 0.3) {
      const onNum = t >= at('numline') - 0.05;
      const f = onNum ? ((t * 0.5) % 1) : ((t * 0.32) % 1);
      const x0 = onNum ? 12 : -245, y0 = onNum ? -7 : -65;
      tr(wpDrop, lerp(x0, 232, f), lerp(y0, 42, f));
      op(wpFlowArr, onNum ? 1 : 0.35);
      op(mythBadge, onNum ? 1 : 0);
      op(wpFoot, onNum ? 0 : 1);
      setText(wpHead, onNum ? 'NEGATIVE NUMBERS: −400 kPa IS HIGHER THAN −800 kPa!' : 'WATER POTENTIAL (Ψ, kPa) — PURE WATER = 0 kPa');
    }
    if (t >= at('visking') && t <= end('rise') + 0.3) {
      const pRise = P(t, at('rise') - 0.1, 2.8, ease);
      const colH = lerp(32, 148, pRise);
      attr(capCol, 'y', 22 - colH);
      attr(capCol, 'height', colH);
      attr(vBag, 'rx', lerp(44, 54, pRise));
      attr(vBag, 'ry', lerp(60, 66, pRise));
      op(vIn1, 0.35 + 0.65 * pRise);
      op(vIn2, 0.35 + 0.65 * pRise);
    }
  };
});
