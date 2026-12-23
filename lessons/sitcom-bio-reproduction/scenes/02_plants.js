/* Scene 2: Flowers, pollination, fertilisation & germination.
   THREE SHOWPIECE BESPOKE DIAGRAMS:
   1. Insect vs Wind Pollinated Flower Split (animated bee + drifting wind pollen cloud)
   2. Animated Pollen Tube growing down style to ovule stamping POLLINATION ≠ FERTILISATION!
   3. Seed Germination W-O-W 4-Tube Control Experiment proving Light is NOT required. */
scene('plants', S => {
  const { at, end, mid } = S;
  const d = sci11Director(S);

  d.add('room', sci11Room(d.bg));
  d.add('stage', sci11StageBg(d.bg));
  d.who('rohan'); d.who('dr_patel'); d.who('cell'); d.who('mole'); d.who('joule');

  // 1. Labelled Flower Cross-Section ('parts')
  const partsG = G(d.fg);
  E('rect', { x: -355, y: -235, width: 710, height: 470, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.emerald, 'stroke-width': 4 }, partsG);
  T(partsG, 0, -190, 'FLOWER ANATOMY — STAMEN (♂) & CARPEL (♀)', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Flower centered at (0, 26)
  E('rect', { x: -12, y: 120, width: 24, height: 78, rx: 6, fill: '#22C55E' }, partsG);
  E('ellipse', { cx: 0, cy: 118, rx: 46, ry: 16, fill: '#16A34A' }, partsG);
  // Sepals
  E('ellipse', { cx: -66, cy: 102, rx: 40, ry: 14, fill: '#34D399', transform: 'rotate(-24 -66 102)' }, partsG);
  E('ellipse', { cx: 66, cy: 102, rx: 40, ry: 14, fill: '#34D399', transform: 'rotate(24 66 102)' }, partsG);
  // Petals
  [[-108, 36, -42], [-80, -32, -18], [0, -64, 0], [80, -32, 18], [108, 36, 42]].forEach(([px, py, rot]) => {
    E('ellipse', { cx: px, cy: py, rx: 52, ry: 24, fill: '#FB7185', stroke: '#FDA4AF', 'stroke-width': 2.5, transform: `rotate(${rot} ${px} ${py})` }, partsG);
  });
  // Carpel (female): ovary + ovule + style + stigma
  E('ellipse', { cx: 0, cy: 84, rx: 42, ry: 34, fill: '#F59E0B', stroke: '#FEF3C7', 'stroke-width': 3 }, partsG);
  E('ellipse', { cx: 0, cy: 88, rx: 19, ry: 15, fill: '#A78BFA', stroke: '#EDE9FE', 'stroke-width': 2.5 }, partsG);
  E('rect', { x: -10, y: 4, width: 20, height: 54, rx: 5, fill: '#F59E0B' }, partsG);
  E('ellipse', { cx: 0, cy: 2, rx: 24, ry: 11, fill: '#FBBF24', stroke: '#FEF3C7', 'stroke-width': 2.5 }, partsG);
  // Stamens (male): filaments + anthers
  [[-36, 72, -62, -10], [36, 72, 62, -10]].forEach(([x1, y1, x2, y2]) => {
    E('line', { x1, y1, x2, y2, stroke: '#38BDF8', 'stroke-width': 6, 'stroke-linecap': 'round' }, partsG);
    E('rect', { x: x2 - 14, y: y2 - 9, width: 28, height: 18, rx: 7, fill: '#38BDF8', stroke: '#E0F2FE', 'stroke-width': 2.5 }, partsG);
  });
  // Clean non-overlapping labels left (male + accessory) & right (female)
  labelLine(partsG, -172, -108, -68, -12, 'Anther (pollen)', { size: 19, fill: '#38BDF8', line: '#38BDF8', anchor: 'end' });
  labelLine(partsG, -172, -52, -48, 34, 'Filament', { size: 19, fill: '#38BDF8', line: '#38BDF8', anchor: 'end' });
  labelLine(partsG, -172, 22, -108, 36, 'Petal (attracts)', { size: 19, fill: '#FDA4AF', line: '#FB7185', anchor: 'end' });
  labelLine(partsG, -172, 108, -76, 102, 'Sepal (protects)', { size: 19, fill: '#6EE7B7', line: '#34D399', anchor: 'end' });
  labelLine(partsG, 152, -102, 16, 0, 'Stigma (sticky)', { size: 19, fill: '#FDE68A', line: '#FBBF24', anchor: 'start' });
  labelLine(partsG, 152, -38, 10, 32, 'Style', { size: 19, fill: '#FDE68A', line: '#FBBF24', anchor: 'start' });
  labelLine(partsG, 152, 34, 42, 82, 'Ovary', { size: 19, fill: '#FDE68A', line: '#FBBF24', anchor: 'start' });
  labelLine(partsG, 152, 104, 18, 90, 'Ovule (holds egg)', { size: 19, fill: '#DDD6FE', line: '#A78BFA', anchor: 'start' });
  T(partsG, -225, -148, '♂ STAMEN', { size: 19, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(partsG, 225, -148, '♀ CARPEL', { size: 19, weight: 800, anchor: 'middle', fill: '#FBBF24' });

  // 2. SHOWPIECE 1: Insect vs Wind Pollinated Flower Split ('insect' + 'wind')
  const splitG = G(d.fg);
  E('rect', { x: -355, y: -235, width: 710, height: 470, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.gold, 'stroke-width': 4 }, splitG);
  T(splitG, 0, -192, 'INSECT-POLLINATED  vs  WIND-POLLINATED FLOWERS', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('line', { x1: 0, y1: -162, x2: 0, y2: 215, stroke: '#475569', 'stroke-width': 3, 'stroke-dasharray': '8 6' }, splitG);

  // LEFT HALF: Insect-pollinated
  const insL = G(splitG);
  T(insL, -178, -148, 'INSECT (Buttercup / Clover)', { size: 20, weight: 800, anchor: 'middle', fill: '#FB7185' });
  // Bright flower at (-178, -16)
  E('rect', { x: -184, y: 24, width: 12, height: 48, rx: 4, fill: '#22C55E' }, insL);
  [[-226, -10, -35], [-210, -48, -12], [-178, -62, 0], [-146, -48, 12], [-130, -10, 35]].forEach(([px, py, rot]) => {
    E('ellipse', { cx: px, cy: py, rx: 32, ry: 16, fill: '#FB7185', stroke: '#FECDD3', 'stroke-width': 2, transform: `rotate(${rot} ${px} ${py})` }, insL);
  });
  E('circle', { cx: -178, cy: -16, r: 16, fill: '#F59E0B' }, insL); // internal stigma/nectar
  E('circle', { cx: -198, cy: -22, r: 7, fill: '#38BDF8' }, insL);  // internal anther
  E('circle', { cx: -158, cy: -22, r: 7, fill: '#38BDF8' }, insL);
  // Animated Bumblebee
  const bee = G(insL);
  E('ellipse', { cx: 0, cy: -12, rx: 10, ry: 6, fill: 'rgba(224,242,254,0.85)' }, bee);
  E('ellipse', { cx: 0, cy: 0, rx: 16, ry: 10, fill: '#FACC15', stroke: SC_INK, 'stroke-width': 2.5 }, bee);
  E('line', { x1: -4, y1: -9, x2: -4, y2: 9, stroke: SC_INK, 'stroke-width': 4 }, bee);
  E('line', { x1: 5, y1: -9, x2: 5, y2: 9, stroke: SC_INK, 'stroke-width': 4 }, bee);
  E('circle', { cx: -12, cy: 6, r: 4, fill: '#F97316' }, bee); // sticky pollen dot on bee
  const insList = [
    '• Bright petals · Scent & Nectar',
    '• Sticky/spiky pollen (small amount)',
    '• Anthers & sticky stigma INSIDE',
  ];
  insList.forEach((txt, i) => T(insL, -338, 114 + i * 32, txt, { size: 15.5, weight: 700, fill: '#FFE4E6', font: FB }));

  // RIGHT HALF: Wind-pollinated
  const windR = G(splitG);
  T(windR, 178, -148, 'WIND (Grass / Hazel)', { size: 20, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  // Dull green grass stalk at (142, 42)
  E('rect', { x: 136, y: -28, width: 12, height: 104, rx: 4, fill: '#4ADE80' }, windR);
  // Small dull bracts
  E('ellipse', { cx: 124, cy: 14, rx: 16, ry: 8, fill: '#65A30D', transform: 'rotate(-20 124 14)' }, windR);
  E('ellipse', { cx: 160, cy: 14, rx: 16, ry: 8, fill: '#65A30D', transform: 'rotate(20 160 14)' }, windR);
  // Long dangling filaments + anthers outside
  const ant1 = G(windR); tr(ant1, 138, -24);
  E('path', { d: 'M0,0 Q-48,-24 -68,12', fill: 'none', stroke: '#A3E635', 'stroke-width': 3.5 }, ant1);
  E('ellipse', { cx: -68, cy: 18, rx: 13, ry: 7, fill: '#FDE047', stroke: SC_INK, 'stroke-width': 2 }, ant1);
  const ant2 = G(windR); tr(ant2, 146, -24);
  E('path', { d: 'M0,0 Q38,-34 62,4', fill: 'none', stroke: '#A3E635', 'stroke-width': 3.5 }, ant2);
  E('ellipse', { cx: 62, cy: 10, rx: 13, ry: 7, fill: '#FDE047', stroke: SC_INK, 'stroke-width': 2 }, ant2);
  // Feathery hanging stigma
  const feath = G(windR); tr(feath, 248, -18);
  E('path', { d: 'M0,40 Q4,-10 10,-48', fill: 'none', stroke: '#FBBF24', 'stroke-width': 4 }, feath);
  for (let k = -36; k <= 24; k += 12) {
    E('line', { x1: 6, y1: k, x2: -14, y2: k - 7, stroke: '#FDE68A', 'stroke-width': 2.5 }, feath);
    E('line', { x1: 6, y1: k, x2: 26, y2: k - 7, stroke: '#FDE68A', 'stroke-width': 2.5 }, feath);
  }
  T(windR, 255, 42, 'Feathery\nstigma', { size: 15, weight: 700, anchor: 'middle', fill: '#FDE68A', lh: 18 });
  // Huge drifting cloud of smooth pollen dots
  const wPollen = [];
  const wr = rng(42);
  for (let i = 0; i < 18; i++) {
    const dot = E('circle', { r: 3.5, fill: '#FEF08A', opacity: 0.85 }, windR);
    wPollen.push({ dot, x0: 70 + wr() * 190, y0: -80 + wr() * 110, sp: 45 + wr() * 45 });
  }
  const windList = [
    '• Tiny dull / no petals · No scent/nectar',
    '• HUGE cloud of tiny light smooth pollen',
    '• Dangling anthers · Feathery stigma',
  ];
  windList.forEach((txt, i) => T(windR, 16, 114 + i * 32, txt, { size: 15.5, weight: 700, fill: '#E0F2FE', font: FB }));

  // 3. Self vs Cross pollination ('selfx')
  const cSelfX = sci11Compare(d.fg,
    { title: 'SELF-POLLINATION', col: SCI11.gold, body: '• Anther → stigma of **same flower** or **same plant**\n• Produces **less genetic variation**' },
    { title: 'CROSS-POLLINATION', col: SCI11.emerald, body: '• Between **different plants** of same species\n• **More genetic variation**\n• Staggered anther/stigma ripening forces it!' },
    { w: 720 });

  // 4. SHOWPIECE 2: Animated Pollen Tube + POLLINATION ≠ FERTILISATION! Stamp ('tube' + 'fert')
  const tubeG = G(d.fg);
  E('rect', { x: -355, y: -235, width: 710, height: 470, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.violet, 'stroke-width': 4 }, tubeG);
  T(tubeG, 0, -190, 'POLLEN TUBE GROWTH  →  PLANT FERTILISATION', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Carpel centered at x = -152
  const cxP = -152;
  // Stigma top
  E('rect', { x: cxP - 70, y: -146, width: 140, height: 26, rx: 13, fill: '#F59E0B', stroke: '#FEF3C7', 'stroke-width': 3 }, tubeG);
  T(tubeG, cxP, -128, 'Sticky Stigma', { size: 14.5, weight: 800, anchor: 'middle', fill: '#0F172A' });
  // Style tube
  E('rect', { x: cxP - 20, y: -120, width: 40, height: 134, fill: 'rgba(245,158,11,0.35)', stroke: '#F59E0B', 'stroke-width': 3 }, tubeG);
  // Ovary outer
  E('ellipse', { cx: cxP, cy: 78, rx: 84, ry: 66, fill: 'rgba(245,158,11,0.18)', stroke: '#F59E0B', 'stroke-width': 3.5 }, tubeG);
  // Ovule inner
  E('ellipse', { cx: cxP, cy: 84, rx: 46, ry: 36, fill: 'rgba(34,197,94,0.22)', stroke: '#34D399', 'stroke-width': 3 }, tubeG);
  // Egg cell nucleus
  const eggNuc = E('circle', { cx: cxP, cy: 88, r: 15, fill: '#22C55E', stroke: '#BBF7D0', 'stroke-width': 2.5 }, tubeG);
  T(tubeG, cxP - 94, 52, 'Micropyle', { size: 16, weight: 700, anchor: 'end', fill: '#BAE6FD' });
  T(tubeG, cxP - 94, 92, 'Ovary', { size: 17, weight: 800, anchor: 'end', fill: '#FDE68A' });
  T(tubeG, cxP, 162, 'Ovule + Egg cell', { size: 16.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  // Pollen grain sitting cleanly ON TOP of stigma bar (zero text overlap!)
  E('circle', { cx: cxP, cy: -162, r: 13, fill: '#A78BFA', stroke: '#FFFFFF', 'stroke-width': 2.5 }, tubeG);
  // Animated pollen tube line growing down style into ovule
  const pTubePath = E('path', {
    d: `M${cxP},-148 L${cxP},20 Q${cxP},42 ${cxP - 18},58 Q${cxP - 32},72 ${cxP - 14},86`,
    fill: 'none', stroke: '#C084FC', 'stroke-width': 8, 'stroke-linecap': 'round',
    pathLength: 1, 'stroke-dasharray': '1 1', 'stroke-dashoffset': 1,
  }, tubeG);
  // Animated male gamete nucleus travelling down the tube
  const maleNuc = E('circle', { cx: cxP, cy: -148, r: 9, fill: '#FF5FA2', stroke: '#FFFFFF', 'stroke-width': 2 }, tubeG);
  const fuseFlash = spark(tubeG, 30, { color: '#FFE45C', seed: 5 }); tr(fuseFlash, cxP, 88); op(fuseFlash, 0);
  // Right side stamp & explanation (completely clear of carpel!)
  const pStamp = G(tubeG); tr(pStamp, 158, -82, 0.69, -5);
  E('rect', { x: -235, y: -40, width: 470, height: 80, rx: 12, fill: 'rgba(127,29,29,0.92)', stroke: '#EF4444', 'stroke-width': 6 }, pStamp);
  T(pStamp, 0, 12, 'POLLINATION ≠ FERTILISATION!', { size: 28, weight: 800, anchor: 'middle', fill: '#FCA5A5', ls: 1 });
  const tStep1 = T(tubeG, 158, -4, '1. Pollen grain grows **pollen tube**\n    down style using enzymes', { size: 18, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#C4B5FD', font: FB, lh: 24 });
  const tStep2 = T(tubeG, 158, 68, '2. **Male gamete NUCLEUS** fuses\n    with egg nucleus in **ovule**!', { size: 18, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#56D69B', font: FB, lh: 24 });
  const tWarn = chip(tubeG, 'NEVER say "whole pollen grain fertilises egg"!', { size: 17.5, fill: '#7F1D1D', stroke: '#FF6B6B', sw: 2.5, color: '#FFE4E6' });
  tr(tWarn, 0, 206);

  // 5. Ovule->Seed / Ovary->Fruit panel ('fruit')
  const fruitG = G(d.fg);
  E('rect', { x: -350, y: -200, width: 700, height: 400, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.emerald, 'stroke-width': 4 }, fruitG);
  T(fruitG, 0, -154, 'AFTER FERTILISATION: SEED & FRUIT FORMATION', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const fRows = [
    ['OVULE', '#A78BFA', 'SEED (contains diploid embryo)', '#56D69B', -70],
    ['OVARY WALL', '#F59E0B', 'FRUIT (protects & aids dispersal)', '#FB7185', 22],
  ];
  fRows.forEach(([lTxt, lCol, rTxt, rCol, y]) => {
    const cL = chip(fruitG, lTxt, { size: 22, w: 190, fill: 'rgba(255,255,255,0.08)', stroke: lCol, sw: 3, color: lCol }); tr(cL, -210, y);
    arrow(fruitG, -104, y, -32, y, { color: '#FFE45C', width: 5, head: 14 });
    const cR = chip(fruitG, rTxt, { size: 20, w: 355, fill: 'rgba(255,255,255,0.08)', stroke: rCol, sw: 3, color: '#FFFFFF' }); tr(cR, 155, y);
  });
  T(fruitG, 0, 108, 'Zygote divides by **mitosis** → embryo · Petals & stamens wither away', { size: 20, weight: 700, anchor: 'middle', fill: '#BAE6FD', boldFill: '#FFE45C', font: FB });

  // 6. Seed Dispersal 5-Method Board ('disp')
  const dispG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.accent, 'stroke-width': 4 }, dispG);
  T(dispG, 0, -182, 'SEED DISPERSAL (BEYOND 4BI1) — CUTS COMPETITION', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(dispG, 0, -144, 'Avoids parent competition for **light, water, minerals & space**', { size: 19, weight: 700, anchor: 'middle', fill: '#BAE6FD', boldFill: '#56D69B', font: FB });
  const dCards = [
    ['WIND', 'Wings (sycamore)\nParachutes (dandelion)', '#38BDF8', -222, -46],
    ['ANIMAL HOOKS', 'Catch fur/feathers\n(burdock, goosegrass)', '#F59E0B', 0, -46],
    ['ANIMAL EATEN', 'Sweet fruit, tough seeds\n(blackberry, tomato)', '#FB7185', 222, -46],
    ['WATER', 'Buoyant waterproof\n(coconut)', '#2DD4BF', -118, 108],
    ['EXPLOSIVE', 'Pods dry & split\n(pea, gorse)', '#A78BFA', 118, 108],
  ];
  dCards.forEach(([hd, body, col, cx, cy]) => {
    E('rect', { x: cx - 102, y: cy - 64, width: 204, height: 128, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 3 }, dispG);
    T(dispG, cx, cy - 30, hd, { size: 18, weight: 800, anchor: 'middle', fill: col });
    T(dispG, cx, cy + 4, body, { size: 16.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB, lh: 22 });
  });

  // 7. SHOWPIECE 3: Seed Germination W-O-W 4-Tube Control Experiment ('wow' + 'dark')
  const wowG = G(d.fg);
  E('rect', { x: -355, y: -235, width: 710, height: 470, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.gold, 'stroke-width': 4 }, wowG);
  const wowHead = T(wowG, 0, -192, 'GERMINATION 4-TUBE TEST — W-O-W (NO LIGHT!)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Highlight frame around Tube 1 for 'dark'
  const darkBox = E('rect', { x: -332, y: -158, width: 170, height: 326, rx: 14, fill: 'rgba(34,197,94,0.12)', stroke: '#56D69B', 'stroke-width': 3.5, 'stroke-dasharray': '8 5' }, wowG);
  const tXs = [-247, -82, 83, 248];
  const tSpecs = [
    { lbl: '1 · DARK', cond: 'W + O₂ + 20°C\nNO LIGHT', col: '#56D69B', ok: true, liq: 0.22, liqCol: '#38BDF8', oil: false, cold: false },
    { lbl: '2 · DRY', cond: 'NO WATER\nO₂ + 20°C', col: '#FF6B6B', ok: false, liq: 0.0, liqCol: '#38BDF8', oil: false, cold: false },
    { lbl: '3 · NO O₂', cond: 'Boiled water\n+ oil seal', col: '#FF6B6B', ok: false, liq: 0.65, liqCol: '#1D84A6', oil: true, cold: false },
    { lbl: '4 · COLD', cond: 'Fridge 4°C\nW + O₂', col: '#FF6B6B', ok: false, liq: 0.22, liqCol: '#93C5FD', oil: false, cold: true },
  ];
  const sprouts = [];
  tSpecs.forEach((sp, i) => {
    const x = tXs[i];
    T(wowG, x, -134, sp.lbl, { size: 19, weight: 800, anchor: 'middle', fill: sp.col });
    const tt = testTube(wowG, 54, 168, { level: sp.liq, liquid: sp.liqCol });
    tr(tt, x, -16);
    if (sp.oil) {
      E('rect', { x: x - 24, y: -48, width: 48, height: 12, rx: 3, fill: '#FACC15', opacity: 0.9 }, wowG);
      T(wowG, x, -54, 'Oil', { size: 14, weight: 800, anchor: 'middle', fill: '#FDE047' });
    }
    if (sp.cold) T(wowG, x, -74, '4°C', { size: 16, weight: 800, anchor: 'middle', fill: '#BAE6FD' });
    if (i === 0) T(wowG, x, -108, 'DARK BOX', { size: 14, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    // Seeds at bottom of tube
    E('ellipse', { cx: x - 9, cy: 48, rx: 8, ry: 6, fill: '#D97706', stroke: '#FEF3C7', 'stroke-width': 1.5 }, wowG);
    E('ellipse', { cx: x + 9, cy: 50, rx: 8, ry: 6, fill: '#D97706', stroke: '#FEF3C7', 'stroke-width': 1.5 }, wowG);
    if (sp.ok) {
      const sh = G(wowG); tr(sh, x, 46);
      E('path', { d: 'M-8,0 Q-12,-34 -2,-66 M8,2 Q12,-30 4,-58', fill: 'none', stroke: '#4ADE80', 'stroke-width': 4.5, 'stroke-linecap': 'round' }, sh);
      E('ellipse', { cx: -6, cy: -68, rx: 10, ry: 5, fill: '#22C55E', transform: 'rotate(-25 -6 -68)' }, sh);
      E('ellipse', { cx: 8, cy: -60, rx: 10, ry: 5, fill: '#22C55E', transform: 'rotate(22 8 -60)' }, sh);
      sprouts.push(sh);
    }
    T(wowG, x, 102, sp.cond, { size: 15.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB, lh: 20 });
    const resC = chip(wowG, sp.ok ? '✓ SPROUTS!' : '✗ NO GROWTH', { size: 14.5, w: 142, fill: sp.ok ? '#14532D' : '#7F1D1D', stroke: sp.col, sw: 2, color: '#FFFFFF' });
    tr(resC, x, 148);
  });
  const wowFoot = T(wowG, 0, 200, '', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  // 8. Enzyme Temperature Curve & 84% Maths ('calc')
  const calcG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.sky, 'stroke-width': 4 }, calcG);
  T(calcG, 0, -180, 'TEMPERATURE & PERCENTAGE GERMINATION', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Left mini graph: 5C, 20C, 40C
  E('line', { x1: -305, y1: 72, x2: -18, y2: 72, stroke: '#94A3B8', 'stroke-width': 3 }, calcG);
  E('line', { x1: -305, y1: 72, x2: -305, y2: -120, stroke: '#94A3B8', 'stroke-width': 3 }, calcG);
  T(calcG, -162, -132, 'Germination vs Temp', { size: 18, weight: 800, anchor: 'middle', fill: '#BAE6FD' });
  // Bars for 5°C (1), 20°C (18), 40°C (4)
  [[-262, 12, '#38BDF8', '5°C', 'Slow'], [-162, 152, '#22C55E', '20°C', 'Peak!'], [-62, 36, '#EF4444', '40°C', 'Denatured']].forEach(([bx, bh, col, tL, note]) => {
    E('rect', { x: bx - 24, y: 72 - bh, width: 48, height: bh, rx: 6, fill: col }, calcG);
    T(calcG, bx, 100, tL, { size: 17, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(calcG, bx, 72 - bh - 10, note, { size: 15.5, weight: 800, anchor: 'middle', fill: col });
  });
  T(calcG, -162, 146, 'Enzymes **DENATURE** at 40°C\n— NEVER say "killed"!', { size: 17.5, weight: 700, anchor: 'middle', fill: '#FCA5A5', boldFill: '#FFE45C', font: FB, lh: 23 });
  // Right box: Percentage calculation
  E('rect', { x: 26, y: -128, width: 300, height: 298, rx: 16, fill: 'rgba(255,255,255,0.06)', stroke: '#FFE45C', 'stroke-width': 3 }, calcG);
  T(calcG, 176, -86, 'WORKED MATHS', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(calcG, 176, -42, '42 of 50 seeds sprout:', { size: 19, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  T(calcG, 176, 8, '(42 ÷ 50) × 100', { size: 26, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(calcG, 176, 56, '= 0.84 × 100', { size: 23, weight: 700, anchor: 'middle', fill: '#CBD5E1' });
  const ansC = chip(calcG, '= 84%', { size: 30, fill: '#14532D', stroke: '#56D69B', sw: 3, color: '#FFFFFF' });
  tr(ansC, 176, 118);

  d.shot(0, { set: 'stage', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('insect') - 0.05, { set: 'stage', cast: { cell: { x: 205, y: 475, s: 0.95, mood: 'happy' } } })
    .shot(at('wind') - 0.05, { set: 'stage', cast: { joule: { x: 205, y: 475, s: 0.95, mood: 'happy' } } })
    .shot(at('selfx') - 0.05, { set: 'room', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('tube') - 0.05, { set: 'stage', cast: { cell: { x: 205, y: 475, s: 0.95, mood: 'smug' } } })
    .shot(at('fert') - 0.05, { set: 'stage', cast: { cell: { x: 205, y: 475, s: 0.95, mood: 'happy' } } })
    .shot(at('fruit') - 0.05, { set: 'stage', cast: { mole: { x: 205, y: 475, s: 0.95, mood: 'happy' } } })
    .shot(at('disp') - 0.05, { set: 'room', cast: { rohan: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('wow') - 0.05, { set: 'stage', cast: { joule: { x: 205, y: 475, s: 0.95, mood: 'happy' } } })
    .shot(at('dark') - 0.05, { set: 'stage', cast: { rohan: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('calc') - 0.05, { set: 'room', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'deadpan' } } });

  d.pop(partsG, at('parts') + 0.05, end('parts') + 0.2, 780, 385);
  d.pop(splitG, at('insect') + 0.05, end('wind') + 0.2, 780, 385);
  d.pop(cSelfX, at('selfx') + 0.06, end('selfx') + 0.2, 780, 380);
  d.pop(tubeG, at('tube') + 0.05, end('fert') + 0.2, 780, 385);
  d.pop(fruitG, at('fruit') + 0.05, end('fruit') + 0.2, 780, 380);
  d.pop(dispG, at('disp') + 0.05, end('disp') + 0.2, 780, 385);
  d.pop(wowG, at('wow') + 0.05, end('dark') + 0.2, 780, 385);
  d.pop(calcG, at('calc') + 0.05, end('calc') + 0.3, 780, 385);

  return t => {
    d.upd(t);
    // Showpiece 1: Insect vs Wind animation
    if (t >= at('insect') && t <= end('wind') + 0.3) {
      const onWind = t >= at('wind') - 0.05;
      op(insL, onWind ? 0.38 : 1);
      op(windR, onWind ? 1 : 0.38);
      // Bee orbits insect flower
      tr(bee, -178 + Math.cos(t * 2.4) * 56, -68 + Math.sin(t * 4.8) * 20);
      // Wind pollen drifts left to right into feathery stigma
      wPollen.forEach(p => {
        const px = 70 + ((p.x0 - 70 + t * p.sp) % 210);
        const py = p.y0 + Math.sin(t * 3 + p.x0) * 8;
        attr(p.dot, 'cx', px); attr(p.dot, 'cy', py);
      });
      tr(ant1, 138, -24, 1, Math.sin(t * 3.2) * 8);
      tr(ant2, 146, -24, 1, Math.cos(t * 2.9) * 8);
    }
    // Showpiece 2: Pollen tube growth + male nucleus fusion
    if (t >= at('tube') && t <= end('fert') + 0.3) {
      const growP = P(t, at('tube') + 0.3, Math.max(2.0, end('tube') - at('tube') - 0.6), ease);
      attr(pTubePath, 'stroke-dashoffset', (1 - growP).toFixed(4));
      const stP = P(t, mid('tube', 0.25), 0.35, pop);
      op(pStamp, clamp(stP * 2));
      tr(pStamp, 158, -82, Math.max(0.01, 0.69 * stP), -5);
      const onFert = t >= at('fert') - 0.05;
      const nucP = onFert ? P(t, at('fert') + 0.15, 2.2, ease) : 0;
      op(maleNuc, onFert && nucP < 0.96 ? 1 : 0);
      const my = lerp(-140, 86, nucP);
      const mx = nucP < 0.72 ? cxP : lerp(cxP, cxP - 14, (nucP - 0.72) / 0.28);
      attr(maleNuc, 'cx', mx); attr(maleNuc, 'cy', my);
      const fused = onFert && nucP >= 0.92;
      op(fuseFlash, fused ? 1 : 0);
      if (fused) { fuseFlash.upd(t); attr(eggNuc, 'fill', '#FFE45C'); }
      else attr(eggNuc, 'fill', '#22C55E');
      op(tStep2, onFert ? 1 : 0.45);
    }
    // Showpiece 3: W-O-W 4-Tube Germination animation
    if (t >= at('wow') && t <= end('dark') + 0.3) {
      const onDark = t >= at('dark') - 0.05;
      op(darkBox, onDark ? 0.55 + 0.45 * wave(t, 1.4) : 0.25);
      const spGrow = P(t, at('wow') + 0.4, 2.4, easeOut);
      sprouts.forEach(sh => tr(sh, -247, 46, Math.max(0.05, spGrow)));
      setText(wowFoot, onDark
        ? 'LIGHT IS NOT REQUIRED — Cotyledon food store fuels early growth!'
        : 'Water (activates enzymes) · Oxygen (ATP respiration) · Warmth (optimum enzymes)');
    }
  };
});
