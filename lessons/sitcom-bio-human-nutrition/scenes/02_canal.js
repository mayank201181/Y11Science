/* Scene 2: Alimentary canal, peristalsis, stomach HCl, gut pH shift & Egestion vs Excretion.
   Bespoke animated showpieces: Alimentary Canal Journey + Accessory Organs, Upside-Down Peristalsis
   Dual-Muscle Squeeze, Live pH Shift Meter (pH 7 -> pH 2 -> pH 8), and Egestion vs Excretion Comparator. */
scene('canal', S => {
  const { at, end, mid } = S;
  const d = sci11Director(S);

  d.add('stage', sci11StageBg(d.bg));
  d.add('room', sci11Room(d.bg));
  d.who('rohan'); d.who('dr_patel'); d.who('cell'); d.who('mole'); d.who('joule');

  // 1. Animated Alimentary Canal Journey ('route')
  const canalPanel = G(d.fg);
  E('rect', { x: -355, y: -235, width: 710, height: 470, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.accent, 'stroke-width': 4 }, canalPanel);
  T(canalPanel, 0, -192, 'THE ALIMENTARY CANAL — STRICT ORDER', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Dashed Accessory Organs sidebar on left
  E('rect', { x: -332, y: -148, width: 224, height: 306, rx: 16, fill: 'rgba(245,183,49,0.08)', stroke: '#F5B731', 'stroke-width': 2.5, 'stroke-dasharray': '8 5' }, canalPanel);
  T(canalPanel, -220, -112, 'ACCESSORY ORGANS', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(canalPanel, -220, -86, 'Food NEVER enters!', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FF6B6B', font: FB });
  const accList = [
    ['Liver', 'Makes bile', '#F59E0B', -42],
    ['Gall bladder', 'Stores bile', '#56D69B', 24],
    ['Pancreas', 'Juice + alkali', '#38BDF8', 90],
  ];
  accList.forEach(([nm, jb, col, y]) => {
    E('rect', { x: -312, y: y - 22, width: 184, height: 52, rx: 10, fill: 'rgba(15,23,42,0.9)', stroke: col, 'stroke-width': 2 }, canalPanel);
    T(canalPanel, -220, y - 2, nm, { size: 18, weight: 800, anchor: 'middle', fill: col });
    T(canalPanel, -220, y + 20, jb, { size: 15, weight: 600, anchor: 'middle', fill: '#CBD5E1', font: FB });
  });
  // Main gut route nodes (right side snake)
  const gutPts = [
    [-20, -132, '1. Mouth', '#38BDF8'],
    [130, -132, '2. Oesophagus', '#38BDF8'],
    [258, -76,  '3. Stomach', '#F59E0B'],
    [130, -14,  '4. Duodenum', '#56D69B'],
    [-20, 44,   '5. Ileum', '#56D69B'],
    [130, 102,  '6. Colon', '#A78BFA'],
    [258, 102,  '7. Rectum', '#A78BFA'],
    [258, 174,  '8. Anus', '#FB7185'],
  ];
  let gp = `M${gutPts[0][0]},${gutPts[0][1]}`;
  for (let i = 1; i < gutPts.length; i++) gp += ` L${gutPts[i][0]},${gutPts[i][1]}`;
  E('path', { d: gp, fill: 'none', stroke: '#334155', 'stroke-width': 20, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, canalPanel);
  E('path', { d: gp, fill: 'none', stroke: '#2DD4BF', 'stroke-width': 5, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', 'stroke-dasharray': '10 8' }, canalPanel);
  // Duct arrow from accessory organs to Duodenum
  arrow(canalPanel, -108, 24, 62, -14, { color: '#F5B731', width: 3.5, head: 12 });
  gutPts.forEach(([x, y, lbl, col]) => {
    E('circle', { cx: x, cy: y, r: 15, fill: '#0F172A', stroke: col, 'stroke-width': 4 }, canalPanel);
    if (lbl === '5. Ileum') T(canalPanel, x, y + 34, lbl, { size: 17, weight: 800, anchor: 'middle', fill: col });
    else if (lbl === '7. Rectum') T(canalPanel, x + 22, y + 6, lbl, { size: 16.5, weight: 800, anchor: 'start', fill: col });
    else {
      const offY = y === 174 ? 30 : (y === -132 ? -24 : (y === 102 ? 32 : -24));
      T(canalPanel, x, y + offY, lbl, { size: 17, weight: 800, anchor: 'middle', fill: col });
    }
  });
  const bolusDot = E('circle', { r: 13, fill: ball('#FFE45C', '#D97706'), stroke: '#FFFFFF', 'stroke-width': 2.5 }, canalPanel);

  // 2. Five Digestive Processes ('five')
  const fivePanel = G(d.fg);
  E('rect', { x: -355, y: -220, width: 710, height: 440, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.emerald, 'stroke-width': 4 }, fivePanel);
  T(fivePanel, 0, -174, 'FIVE PROCESSES OF NUTRITION — IN ORDER', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const procs = [
    ['1. INGESTION', 'Taking food into the body via the mouth', '#38BDF8'],
    ['2. DIGESTION', 'Breaking large insoluble molecules → small soluble ones', '#F5B731'],
    ['3. ABSORPTION', 'Digested nutrients pass from gut into blood or lymph', '#56D69B'],
    ['4. ASSIMILATION', 'Body cells take up and USE absorbed nutrients', '#A78BFA'],
    ['5. EGESTION', 'Removing undigested food (faeces) via the anus', '#FB7185'],
  ];
  const procEls = procs.map(([title, desc, col], i) => {
    const g = G(fivePanel); tr(g, 0, -114 + i * 66);
    E('rect', { x: -322, y: -24, width: 196, height: 48, rx: 12, fill: 'rgba(255,255,255,0.07)', stroke: col, 'stroke-width': 2.5 }, g);
    T(g, -224, 7, title, { size: 19, weight: 800, anchor: 'middle', fill: col });
    T(g, -114, 7, desc, { size: 16, weight: 700, fill: '#F8FAFC', font: FB });
    return g;
  });

  // 3. Mechanical Digestion & Teeth ('mech')
  const mechPanel = G(d.fg);
  E('rect', { x: -355, y: -220, width: 710, height: 440, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.sky, 'stroke-width': 4 }, mechPanel);
  T(mechPanel, 0, -174, 'MECHANICAL DIGESTION — PHYSICAL BREAKDOWN', { size: 23.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(mechPanel, 0, -138, 'Smaller pieces · **Larger surface area for enzymes** · ZERO chemical change', { size: 18.5, weight: 700, anchor: 'middle', fill: '#BAE6FD', boldFill: '#56D69B', font: FB });
  const teeth = [
    ['INCISORS', 'Chisel-shaped\nCutting & biting', '#38BDF8', -248],
    ['CANINES', 'Pointed\nTearing food', '#A78BFA', -83],
    ['PREMOLARS', 'Two cusps\nCrushing', '#F5B731', 83],
    ['MOLARS', 'Broad cusps\nGrinding', '#56D69B', 248],
  ];
  teeth.forEach(([nm, fn, col, cx]) => {
    E('rect', { x: cx - 74, y: -102, width: 148, height: 146, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.5 }, mechPanel);
    T(mechPanel, cx, -66, nm, { size: 19, weight: 800, anchor: 'middle', fill: col });
    T(mechPanel, cx, -26, fn, { size: 16.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB, lh: 24 });
  });
  E('rect', { x: -322, y: 66, width: 644, height: 124, rx: 14, fill: 'rgba(15,23,42,0.9)', stroke: '#F5B731', 'stroke-width': 2.5 }, mechPanel);
  T(mechPanel, 0, 102, 'Also **stomach churning** (mechanical, NOT chemical!)', { size: 20, weight: 800, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C' });
  T(mechPanel, 0, 138, 'Dental decay: plaque bacteria turn sugar → **lactic acid** (dissolves enamel)', { size: 17.5, weight: 700, anchor: 'middle', fill: '#FECACA', boldFill: '#FF6B6B', font: FB });
  T(mechPanel, 0, 168, 'Prevent: **reduce sugar frequency** + brush with **fluoride toothpaste**', { size: 17.5, weight: 700, anchor: 'middle', fill: '#56D69B', boldFill: '#FFE45C', font: FB });

  // 4. Showpiece 2: Animated Upside-Down Peristalsis Wave ('peri')
  const periPanel = G(d.fg);
  E('rect', { x: -355, y: -235, width: 710, height: 470, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.emerald, 'stroke-width': 4 }, periPanel);
  T(periPanel, 0, -190, 'PERISTALSIS — ONE-WAY MUSCLE WAVE', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const gravChip = chip(periPanel, 'WORKS EVEN UPSIDE DOWN AGAINST GRAVITY!', { size: 18, fill: '#14532D', stroke: '#56D69B', sw: 2.5, color: '#FFFFFF' });
  tr(gravChip, 0, -142);
  // Horizontal gut tube with animated peristalsis wave moving left -> right
  const tubeTop = E('path', { d: '', fill: 'none', stroke: '#F472B6', 'stroke-width': 12, 'stroke-linecap': 'round' }, periPanel);
  const tubeBot = E('path', { d: '', fill: 'none', stroke: '#F472B6', 'stroke-width': 12, 'stroke-linecap': 'round' }, periPanel);
  const periBolus = E('ellipse', { rx: 36, ry: 28, fill: ball('#F5B731', '#B45309'), stroke: '#FEF3C7', 'stroke-width': 3 }, periPanel);
  const bolusTxt = T(periPanel, 0, 0, 'BOLUS', { size: 15, weight: 800, anchor: 'middle', fill: '#451A03' });
  const squeezeLbl = T(periPanel, 0, 0, 'Circular muscle\nCONTRACTS behind', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FF6B6B', lh: 21 });
  const widenLbl = T(periPanel, 0, 0, 'Longitudinal muscle\nWIDENS ahead', { size: 17.5, weight: 800, anchor: 'middle', fill: '#56D69B', lh: 21 });
  arrow(periPanel, -120, 96, 120, 96, { color: '#FFE45C', width: 6, head: 18 });
  T(periPanel, 0, 134, 'Coordinated wave of **circular + longitudinal** smooth muscles', { size: 20, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });
  T(periPanel, 0, 174, 'Moves food in **one direction** — gravity is NOT required!', { size: 19, weight: 700, anchor: 'middle', fill: '#BAE6FD', boldFill: '#56D69B', font: FB });

  // 5. Stomach Acid & Mucus Shield ('stom')
  const stomPanel = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.gold, 'stroke-width': 4 }, stomPanel);
  T(stomPanel, 0, -184, 'THE STOMACH — HCl (pH ≈ 2), PEPSIN & MUCUS', { size: 23.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // J-shaped stomach chamber on left
  E('path', { d: 'M-215,-120 C-285,-80 -305,40 -235,105 C-170,160 -70,135 -55,55 C-45,-10 -120,-40 -145,-120 Z', fill: 'rgba(239,68,68,0.22)', stroke: '#38BDF8', 'stroke-width': 10 }, stomPanel);
  E('path', { d: 'M-215,-120 C-285,-80 -305,40 -235,105 C-170,160 -70,135 -55,55 C-45,-10 -120,-40 -145,-120 Z', fill: 'none', stroke: '#F59E0B', 'stroke-width': 3.5 }, stomPanel);
  const stomBub = bubbles(stomPanel, -255, -30, 145, 115, { n: 9, r: 7, color: '#FCA5A5', seed: 19 });
  T(stomPanel, -178, 22, 'HCl\npH ≈ 2', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C', lh: 26 });
  T(stomPanel, -178, 166, 'Thick **alkaline mucus** lining\nstops self-digestion!', { size: 17.5, weight: 700, anchor: 'middle', fill: '#38BDF8', boldFill: '#BAE6FD', font: FB, lh: 22 });
  // 3 bullet cards on right
  const stJobs = [
    ['1. Kills Bacteria', 'Strong acid destroys swallowed pathogens', '#FF6B6B', -86],
    ['2. Optimum pH for Pepsin', 'Pepsin (protease) works best at pH 2', '#F5B731', 12],
    ['3. Unfolds Proteins + Churns', 'Denatures proteins + mechanical churning', '#56D69B', 110],
  ];
  stJobs.forEach(([hd, bd, col, y]) => {
    E('rect', { x: -16, y: y - 36, width: 342, height: 78, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.5 }, stomPanel);
    T(stomPanel, 6, y - 8, hd, { size: 20, weight: 800, fill: col });
    T(stomPanel, 6, y + 22, bd, { size: 15.5, weight: 600, fill: '#F8FAFC', font: FB });
  });

  // 6. Showpiece 3: Live Gut pH Shift Meter ('ph')
  const phPanel = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.accent, 'stroke-width': 4 }, phPanel);
  T(phPanel, 0, -184, 'THE GUT pH SHIFT: pH 7  →  pH 2  →  pH 7–8', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // pH Spectrum bar (pH 1 to pH 9)
  const phCols = ['#DC2626', '#EF4444', '#F97316', '#F59E0B', '#EAB308', '#84CC16', '#22C55E', '#14B8A6', '#6366F1'];
  for (let i = 0; i < 9; i++) {
    E('rect', { x: -297 + i * 66, y: -120, width: 64, height: 38, rx: 6, fill: phCols[i] }, phPanel);
    T(phPanel, -265 + i * 66, -93, String(i + 1), { size: 20, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  }
  const phPtr = G(phPanel);
  E('polygon', { points: '0,-78 -14,-54 14,-54', fill: '#FFE45C', stroke: SC_INK, 'stroke-width': 2.5 }, phPtr);
  // 3 Organ pH station cards
  const phCards = [
    { cx: -224, col: '#22C55E', org: '1. MOUTH', ph: 'pH ≈ 7', desc: 'Neutral saliva\nSalivary amylase\nactive here' },
    { cx: 0,    col: '#EF4444', org: '2. STOMACH', ph: 'pH ≈ 2', desc: 'HCl acid bath\nPepsin active;\namylase denatures!' },
    { cx: 224,  col: '#14B8A6', org: '3. DUODENUM', ph: 'pH 7–8', desc: 'Alkaline bile +\npancreatic NaHCO₃\nneutralise chyme!' },
  ].map(s => {
    const g = G(phPanel); tr(g, s.cx, 66);
    E('rect', { x: -102, y: -96, width: 204, height: 210, rx: 16, fill: 'rgba(255,255,255,0.06)', stroke: s.col, 'stroke-width': 3.5 }, g);
    T(g, 0, -58, s.org, { size: 20, weight: 800, anchor: 'middle', fill: s.col });
    T(g, 0, -18, s.ph, { size: 30, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    T(g, 0, 26, s.desc, { size: 17, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB, lh: 23 });
    return { g, cx: s.cx };
  });

  // 7. Colon, Rectum & Dehydration ('colon')
  const colonPanel = sci11Card(d.fg,
    '**LARGE INTESTINE — COLON, RECTUM & ANUS:**\n• **Colon:** reabsorbs remaining **water** & mineral salts → semi-solid faeces\n• **Diarrhoea:** contents rush through → water lost → dangerous **dehydration**\n• **Rectum:** stores faeces  ·  **Anus:** expels faeces by **egestion**',
    { w: 710, size: 24, tab: 'WATER REABSORPTION', tabCol: '#6D28D9', stroke: SCI11.violet, boldFill: '#FFE45C' });

  // 8. Showpiece 4: Egestion vs Excretion Trap Comparator ('egest')
  const egestPanel = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: '#EF4444', 'stroke-width': 4 }, egestPanel);
  T(egestPanel, 0, -184, 'EXAM TRAP COMPARATOR: EGESTION vs EXCRETION', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const cmp = sci11Compare(egestPanel,
    { title: 'EGESTION (Faeces)', col: '#F59E0B', body: '• Removes **undigested food** (mostly cellulose fibre)\n• **NEVER entered body cells** or metabolism\n• Expelled via **anus**' },
    { title: 'EXCRETION (Urea, CO₂)', col: '#56D69B', body: '• Removes **metabolic waste** made by body reactions\n• **Urea** (liver → kidneys)\n• **CO₂** (cell respiration)' },
    { w: 676 });
  tr(cmp, 0, 0);
  const notEq = chip(egestPanel, 'FAECES ARE EGESTED — NEVER EXCRETED!', { size: 20, fill: '#991B1B', stroke: '#FFE45C', sw: 3, color: '#FFE45C' });
  tr(notEq, 0, 188);

  d.shot(0, { set: 'stage', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('five') - 0.05, { set: 'stage', cast: { cell: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('mech') - 0.05, { set: 'stage', cast: { mole: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('peri') - 0.05, { set: 'stage', cast: { cell: { x: 205, y: 475, s: 0.96, mood: 'smug' } } })
    .shot(at('stom') - 0.05, { set: 'stage', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('ph') - 0.05, { set: 'stage', cast: { joule: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('colon') - 0.05, { conf: 'rohan', cast: { rohan: { x: 245, y: 455, s: 1.0, mood: 'neutral' } } })
    .shot(at('egest') - 0.05, { conf: 'cell', cast: { cell: { x: 245, y: 435, s: 1.0, mood: 'annoyed' } } });

  d.pop(canalPanel, at('route') + 0.05, end('route') + 0.2, 780, 385);
  d.pop(fivePanel, at('five') + 0.05, end('five') + 0.2, 780, 385);
  d.pop(mechPanel, at('mech') + 0.05, end('mech') + 0.2, 780, 385);
  d.pop(periPanel, at('peri') + 0.05, end('peri') + 0.2, 780, 385);
  d.pop(stomPanel, at('stom') + 0.05, end('stom') + 0.2, 780, 385);
  d.pop(phPanel, at('ph') + 0.05, end('ph') + 0.2, 780, 385);
  d.pop(colonPanel, at('colon') + 0.05, end('colon') + 0.2, 785, 375);
  d.pop(egestPanel, at('egest') + 0.05, end('egest') + 0.3, 785, 385);

  return t => {
    d.upd(t);
    // Animate bolus travelling along gut route
    if (t >= at('route') && t <= end('route') + 0.3) {
      const f = clamp((t - at('route') - 0.4) / Math.max(1, (end('route') - at('route')) * 0.72));
      const idx = Math.min(gutPts.length - 2, Math.floor(f * (gutPts.length - 1)));
      const lf = f * (gutPts.length - 1) - idx;
      const bx = lerp(gutPts[idx][0], gutPts[idx + 1][0], lf);
      const by = lerp(gutPts[idx][1], gutPts[idx + 1][1], lf);
      tr(bolusDot, bx, by);
    }
    if (t >= at('five') && t <= end('five') + 0.3) {
      procEls.forEach((el, i) => op(el, P(t, at('five') + 0.1 + i * 0.8, 0.35, pop)));
    }
    // Animate Peristalsis wave smoothly squeezing bolus from left to right
    if (t >= at('peri') && t <= end('peri') + 0.3) {
      const cyc = ((t - at('peri')) * 0.28) % 1;
      const bx = lerp(-210, 210, cyc);
      let dTop = '', dBot = '';
      for (let x = -290; x <= 290; x += 12) {
        const distBolus = x - bx;
        const bulge = 22 * Math.exp(-(distBolus * distBolus) / 2200);
        const pinch = -24 * Math.exp(-((distBolus + 68) * (distBolus + 68)) / 1800);
        const halfH = 38 + bulge + pinch;
        dTop += (x === -290 ? 'M' : 'L') + `${x},${(-halfH + 8).toFixed(1)} `;
        dBot += (x === -290 ? 'M' : 'L') + `${x},${(halfH + 8).toFixed(1)} `;
      }
      attr(tubeTop, 'd', dTop);
      attr(tubeBot, 'd', dBot);
      tr(periBolus, bx, 8);
      tr(bolusTxt, bx, 13);
      tr(squeezeLbl, clamp(bx - 92, -235, 110), -90);
      tr(widenLbl, clamp(bx + 98, -110, 235), -90);
    }
    if (t >= at('stom') && t <= end('stom') + 0.3) {
      stomBub.upd(t, 1);
    }
    // Animate pH pointer sweeping pH 7 -> pH 2 -> pH 8
    if (t >= at('ph') && t <= end('ph') + 0.3) {
      const f = clamp((t - at('ph')) / Math.max(1, end('ph') - at('ph')));
      let pHVal = 7;
      let activeIdx = 0;
      if (f < 0.33) { pHVal = 7; activeIdx = 0; }
      else if (f < 0.66) { pHVal = lerp(7, 2, ease(clamp((f - 0.33) / 0.18))); activeIdx = 1; }
      else { pHVal = lerp(2, 7.8, ease(clamp((f - 0.66) / 0.18))); activeIdx = 2; }
      const px = -265 + (pHVal - 1) * 66;
      tr(phPtr, px, 0);
      phCards.forEach((c, i) => {
        op(c.g, i === activeIdx ? 1 : 0.45);
        tr(c.g, c.cx, i === activeIdx ? 60 : 70, i === activeIdx ? 1.04 : 0.96);
      });
    }
  };
});
