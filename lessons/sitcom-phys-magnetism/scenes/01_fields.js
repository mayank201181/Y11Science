/* Scene 1: Magnets, fields & hard vs soft. Bespoke animated Bar Magnet N->S Field Lines & Plotting Compasses,
   Magnetic vs Non-Magnetic Materials, Unlike-Pole Uniform Field vs Like-Pole Neutral Point + Earth Magnetic South,
   Cutting a Magnet (Magnetic Domains), Induced Magnetism & Repulsion Test, Soft Iron vs Hard Steel Domain Retention,
   and Magnetising vs Demagnetising methods. */
scene('fields', S => {
  const { at, end, mid } = S;
  const d = sci11Director(S);

  d.add('room', sci11Room(d.bg));
  d.add('stage', sci11StageBg(d.bg));
  d.who('rohan'); d.who('dr_patel'); d.who('cell'); d.who('mole'); d.who('joule');

  // 1. Poles & Magnetic vs Non-Magnetic Materials
  const gPoles = G(d.fg);
  E('rect', { x: -360, y: -225, width: 720, height: 450, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.sky, 'stroke-width': 4 }, gPoles);
  T(gPoles, 0, -182, 'MAGNETIC POLES & MAGNETIC MATERIALS', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Repel & Attract mini animation strip
  E('rect', { x: -330, y: -152, width: 318, height: 118, rx: 14, fill: 'rgba(239,68,68,0.12)', stroke: '#FF6B6B', 'stroke-width': 2.5 }, gPoles);
  T(gPoles, -171, -124, 'LIKE POLES REPEL', { size: 19, weight: 800, anchor: 'middle', fill: '#FF6B6B' });
  const repL = magnet(gPoles, 96, 30, { flip: true }); // S on left, N facing right
  const repR = magnet(gPoles, 96, 30);                 // N facing left, S on right
  E('rect', { x: 12, y: -152, width: 318, height: 118, rx: 14, fill: 'rgba(34,197,94,0.12)', stroke: '#56D69B', 'stroke-width': 2.5 }, gPoles);
  T(gPoles, 171, -124, 'UNLIKE POLES ATTRACT', { size: 19, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const attL = magnet(gPoles, 96, 30, { flip: true }); // S left, N right
  const attR = magnet(gPoles, 96, 30, { flip: true }); // S left, N right (N faces S!)
  const cmpMat = sci11Compare(gPoles,
    { title: '✓ MAGNETIC (ONLY 4!)', col: SCI11.good, body: '• **Iron** & **Steel**\n• **Nickel** & **Cobalt**\nAttracted to magnets' },
    { title: '✗ NON-MAGNETIC', col: SCI11.bad, body: '• **Copper** & **Aluminium**\n• **Wood**, **Plastic**, Brass\nUnaffected (not repelled!)' },
    { w: 656 });
  tr(cmpMat, 0, 92, 0.94);

  // 2. Bespoke Animated Bar Magnet N -> S Field Lines & Plotting Compasses
  const gLines = G(d.fg);
  E('rect', { x: -360, y: -230, width: 720, height: 460, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.emerald, 'stroke-width': 4 }, gLines);
  T(gLines, 0, -186, 'BAR MAGNET: FIELD LINES RUN N → S OUTSIDE', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Field arcs from N (left, x=-110) to S (right, x=+110)
  const arcs = [
    'M-98,-26 C-120,-122 120,-122 98,-26',
    'M-110,-16 C-185,-168 185,-168 110,-16',
    'M-98,26 C-120,122 120,122 98,26',
    'M-110,16 C-185,168 185,168 110,16',
  ];
  arcs.forEach(dStr => E('path', { d: dStr, fill: 'none', stroke: '#34D399', 'stroke-width': 3.5, opacity: 0.9 }, gLines));
  // Side emerging / entering lines
  E('line', { x1: -116, y1: 0, x2: -290, y2: 0, stroke: '#34D399', 'stroke-width': 3.5 }, gLines);
  E('line', { x1: 290, y1: 0, x2: 116, y2: 0, stroke: '#34D399', 'stroke-width': 3.5 }, gLines);
  E('path', { d: 'M-116,-8 Q-235,-58 -282,-112', fill: 'none', stroke: '#34D399', 'stroke-width': 3, opacity: 0.8 }, gLines);
  E('path', { d: 'M-116,8 Q-235,58 -282,112', fill: 'none', stroke: '#34D399', 'stroke-width': 3, opacity: 0.8 }, gLines);
  E('path', { d: 'M282,-112 Q235,-58 116,-8', fill: 'none', stroke: '#34D399', 'stroke-width': 3, opacity: 0.8 }, gLines);
  E('path', { d: 'M282,112 Q235,58 116,8', fill: 'none', stroke: '#34D399', 'stroke-width': 3, opacity: 0.8 }, gLines);
  // N -> S arrowheads at top/bottom apexes & side lines
  const arrTri = (x, y, ang) => {
    const p = E('polygon', { points: '12,0 -8,-7 -4,0 -8,7', fill: '#FFE45C' }, gLines);
    tr(p, x, y, 1, ang); return p;
  };
  arrTri(0, -98, 0); arrTri(0, -130, 0); arrTri(0, 98, 0); arrTri(0, 130, 0);
  arrTri(-220, 0, 180); arrTri(220, 0, 180);
  // Bar magnet centre
  const barM = magnet(gLines, 232, 58);
  tr(barM, 0, 0);
  // Animated plotting compasses
  const mkCompass = (x, y) => {
    const cg = G(gLines); tr(cg, x, y);
    E('circle', { r: 17, fill: '#0F172A', stroke: '#CBD5E1', 'stroke-width': 2.5 }, cg);
    const ndl = G(cg);
    E('polygon', { points: '12,0 0,-4.5 0,4.5', fill: '#EF4444' }, ndl);
    E('polygon', { points: '-12,0 0,-4.5 0,4.5', fill: '#E2E8F0' }, ndl);
    cg.ndl = ndl;
    return cg;
  };
  const comps = [
    [mkCompass(0, -98), 0],
    [mkCompass(132, -80), 42],
    [mkCompass(-132, 80), -138],
    [mkCompass(0, 98), 0],
  ];
  // Glowing moving field bead along top arc
  const fieldBead = E('circle', { r: 6.5, fill: '#FFE45C' }, gLines);
  T(gLines, 0, 174, '• Arrows **N → S outside** (S → N inside) · **Never cross!**', { size: 20, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB });
  T(gLines, 0, 206, '• Closer lines = **stronger field** (strongest at the poles)', { size: 20, weight: 700, anchor: 'middle', fill: '#E2E8F0', boldFill: '#FFE45C', font: FB });

  // 3. Uniform Field vs Neutral Point + Earth Magnetic South
  const gPat = G(d.fg);
  E('rect', { x: -360, y: -230, width: 720, height: 460, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.accent, 'stroke-width': 4 }, gPat);
  T(gPat, 0, -186, 'UNIFORM FIELD  vs  NEUTRAL POINT', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Left box: Unlike poles N - S (uniform)
  E('rect', { x: -332, y: -152, width: 320, height: 274, rx: 16, fill: 'rgba(56,189,248,0.08)', stroke: '#38BDF8', 'stroke-width': 2.5 }, gPat);
  T(gPat, -172, -120, 'UNLIKE POLES (N → S)', { size: 20, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  E('rect', { x: -312, y: -62, width: 48, height: 92, rx: 8, fill: '#E8424F' }, gPat);
  T(gPat, -288, -8, 'N', { size: 28, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  E('rect', { x: -80, y: -62, width: 48, height: 92, rx: 8, fill: '#3B82F6' }, gPat);
  T(gPat, -56, -8, 'S', { size: 28, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  [-44, -22, 0, 22].forEach(yy => arrow(gPat, -260, yy, -84, yy, { color: '#56D69B', width: 3.5, head: 10 }));
  T(gPat, -172, 68, 'Parallel, evenly spaced\n= **UNIFORM FIELD**', { size: 18, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB, lh: 24 });

  // Right box: Like poles N - N (neutral point)
  E('rect', { x: 12, y: -152, width: 320, height: 274, rx: 16, fill: 'rgba(245,183,49,0.08)', stroke: '#F5B731', 'stroke-width': 2.5 }, gPat);
  T(gPat, 172, -120, 'LIKE POLES (N vs N)', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: 32, y: -62, width: 48, height: 92, rx: 8, fill: '#E8424F' }, gPat);
  T(gPat, 56, -8, 'N', { size: 28, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  E('rect', { x: 264, y: -62, width: 48, height: 92, rx: 8, fill: '#E8424F' }, gPat);
  T(gPat, 288, -8, 'N', { size: 28, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  // Bowing outward lines
  E('path', { d: 'M82,-38 Q145,-40 145,-92', fill: 'none', stroke: '#FCA5A5', 'stroke-width': 3.5 }, gPat);
  E('path', { d: 'M82,14 Q145,16 145,62', fill: 'none', stroke: '#FCA5A5', 'stroke-width': 3.5 }, gPat);
  E('path', { d: 'M262,-38 Q199,-40 199,-92', fill: 'none', stroke: '#FCA5A5', 'stroke-width': 3.5 }, gPat);
  E('path', { d: 'M262,14 Q199,16 199,62', fill: 'none', stroke: '#FCA5A5', 'stroke-width': 3.5 }, gPat);
  const neutDot = E('circle', { cx: 172, cy: -16, r: 16, fill: 'rgba(255,228,92,0.22)', stroke: '#FFE45C', 'stroke-width': 3 }, gPat);
  T(gPat, 172, -10, '0', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(gPat, 172, 68, 'Lines bow out → **NEUTRAL POINT**\n(fields cancel to **ZERO!**)', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB, lh: 24 });

  const earthChip = chip(gPat, 'Earth Geographic North = MAGNETIC SOUTH POLE (attracts compass N!)', { size: 18, fill: '#1E3A5F', stroke: '#38BDF8', sw: 2.5, color: '#FFFFFF' });
  tr(earthChip, 0, 172);

  // 4. Cutting a Magnet -> Magnetic Domains
  const gDom = G(d.fg);
  E('rect', { x: -360, y: -220, width: 720, height: 440, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.violet, 'stroke-width': 4 }, gDom);
  T(gDom, 0, -174, 'MAGNETIC DOMAINS — POLES ALWAYS COME IN N–S PAIRS', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const domL = G(gDom), domR = G(gDom);
  const drawHalf = (grp) => {
    E('rect', { x: -115, y: -38, width: 115, height: 76, rx: 8, fill: '#E8424F', stroke: '#FFFFFF', 'stroke-width': 2.5 }, grp);
    E('rect', { x: 0, y: -38, width: 115, height: 76, rx: 8, fill: '#3B82F6', stroke: '#FFFFFF', 'stroke-width': 2.5 }, grp);
    T(grp, -86, 10, 'N', { size: 28, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(grp, 86, 10, 'S', { size: 28, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    // Mini aligned domain arrows
    [-46, 0, 46].forEach(dx => [-14, 14].forEach(dy => arrow(grp, dx + 14, dy, dx - 14, dy, { color: '#FFE45C', width: 3, head: 7 })));
  };
  drawHalf(domL); drawHalf(domR);
  const cutLine = E('line', { x1: 0, y1: -85, x2: 0, y2: 85, stroke: '#FFE45C', 'stroke-width': 4, 'stroke-dasharray': '8 6' }, gDom);
  T(gDom, 0, 110, 'Cut a magnet in half → **TWO COMPLETE MAGNETS** (each has N & S!)', { size: 21, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB });
  T(gDom, 0, 154, 'Aligned **magnetic domains** stay aligned in every piece — no isolated pole!', { size: 19, weight: 700, anchor: 'middle', fill: '#CBD5E1', boldFill: '#FFE45C', font: FB });

  // 5. Induced Magnetism & Repulsion Test
  const gInd = G(d.fg);
  E('rect', { x: -360, y: -220, width: 720, height: 440, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.gold, 'stroke-width': 4 }, gInd);
  T(gInd, 0, -174, 'INDUCED MAGNETISM & THE REPULSION TEST', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const permM = magnet(gInd, 190, 58, { flip: true }); // S left, N right
  tr(permM, -185, -36);
  const ironBar = G(gInd);
  E('rect', { x: -110, y: -29, width: 220, height: 58, rx: 8, fill: '#64748B', stroke: '#CBD5E1', 'stroke-width': 3 }, ironBar);
  T(ironBar, 0, 8, 'IRON BAR', { size: 20, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  const indS = T(ironBar, -84, 9, 'S', { size: 26, weight: 800, anchor: 'middle', fill: '#60A5FA' });
  const indN = T(ironBar, 84, 9, 'N', { size: 26, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  tr(ironBar, 145, -36);
  const pullArr = arrow(gInd, 26, -36, -72, -36, { color: '#56D69B', width: 6, head: 15 });
  T(gInd, 0, 56, 'Near end becomes **OPPOSITE pole** (S faces N) → **ATTRACTION**!', { size: 21, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB });
  const repBadge = chip(gInd, 'EXAM RULE: ONLY REPULSION PROVES A BAR IS A MAGNET!', { size: 19, fill: '#7F1D1D', stroke: '#FF6B6B', sw: 3, color: '#FFFFFF' });
  tr(repBadge, 0, 142);

  // 6. Bespoke Animated Soft Iron vs Hard Steel Domain Panel
  const gHS = G(d.fg);
  E('rect', { x: -360, y: -230, width: 720, height: 460, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.accent, 'stroke-width': 4 }, gHS);
  T(gHS, 0, -186, 'SOFT IRON (TEMPORARY)  vs  HARD STEEL (PERMANENT)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const fieldStatus = chip(gHS, 'EXTERNAL MAGNETIC FIELD: ON', { size: 19, fill: '#14532D', stroke: '#56D69B', sw: 2.5, color: '#FFFFFF' });
  tr(fieldStatus, 0, -138);
  // Left: Soft Iron
  E('rect', { x: -334, y: -102, width: 320, height: 292, rx: 16, fill: 'rgba(56,189,248,0.1)', stroke: '#38BDF8', 'stroke-width': 3 }, gHS);
  T(gHS, -174, -68, 'SOFT IRON (SOFT)', { size: 22, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  E('rect', { x: -294, y: -42, width: 240, height: 74, rx: 10, fill: '#334155', stroke: '#94A3B8', 'stroke-width': 3 }, gHS);
  const softArrows = [];
  const softSeeds = [25, 145, -70, 210, -135, 80, -35, 175];
  for (let i = 0; i < 8; i++) {
    const ag = G(gHS);
    tr(ag, -262 + (i % 4) * 58, -22 + Math.floor(i / 4) * 34);
    E('path', { d: 'M-16,0 L12,0 M6,-6 L14,0 L6,6', fill: 'none', stroke: '#38BDF8', 'stroke-width': 3.5, 'stroke-linecap': 'round' }, ag);
    softArrows.push({ ag, x: -262 + (i % 4) * 58, y: -22 + Math.floor(i / 4) * 34, randAng: softSeeds[i] });
  }
  T(gHS, -174, 72, '• Magnetises **easily**\n• **Loses** magnetism fast\n• **Electromagnet &**\n  **transformer cores!**', { size: 19, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#38BDF8', font: FB, lh: 27 });

  // Right: Hard Steel
  E('rect', { x: 14, y: -102, width: 320, height: 292, rx: 16, fill: 'rgba(245,183,49,0.1)', stroke: '#F5B731', 'stroke-width': 3 }, gHS);
  T(gHS, 174, -68, 'HARD STEEL (HARD)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: 54, y: -42, width: 240, height: 74, rx: 10, fill: '#475569', stroke: '#FFE45C', 'stroke-width': 3 }, gHS);
  for (let i = 0; i < 8; i++) {
    const ag = G(gHS);
    tr(ag, 86 + (i % 4) * 58, -22 + Math.floor(i / 4) * 34);
    E('path', { d: 'M-16,0 L12,0 M6,-6 L14,0 L6,6', fill: 'none', stroke: '#FFE45C', 'stroke-width': 3.5, 'stroke-linecap': 'round' }, ag);
  }
  T(gHS, 174, 72, '• Harder to magnetise\n• **Retains** magnetism!\n• **Permanent magnets**\n  & compass needles', { size: 19, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB, lh: 27 });

  // 7. Magnetise vs Demagnetise
  const gMD = G(d.fg);
  const topMD = chip(gMD, 'MAGNETISING & DEMAGNETISING (beyond 4PH1)', { size: 21, fill: '#0F2433', stroke: SCI11.gold, sw: 3, color: '#FFE45C' });
  tr(topMD, 0, -172);
  const cmpMD = sci11Compare(gMD,
    { title: 'MAGNETISE STEEL', col: SCI11.good, body: 'Align domains:\n• **Stroke** one way with\n  one magnet pole\n• Place inside a **DC**\n  **solenoid** (large current)' },
    { title: 'DEMAGNETISE', col: SCI11.bad, body: 'Jumble domains:\n• **Heat** strongly\n• **Hammer** repeatedly\n• Slowly withdraw from\n  an **AC solenoid**' },
    { w: 710 });
  tr(cmpMD, 0, 26);

  d.shot(0, { set: 'room', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('lines') - 0.05, { set: 'stage', cast: { joule: { x: 205, y: 475, s: 0.96, mood: 'smug' } } })
    .shot(at('patterns') - 0.05, { set: 'stage', cast: { rohan: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('domains') - 0.05, { set: 'stage', cast: { mole: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('induced') - 0.05, { set: 'room', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'deadpan' } } })
    .shot(at('hardsoft') - 0.05, { set: 'stage', cast: { joule: { x: 205, y: 475, s: 0.96, mood: 'smug' } } })
    .shot(at('magdemag') - 0.05, { set: 'stage', cast: { cell: { x: 205, y: 475, s: 0.96, mood: 'happy' } } });

  d.pop(gPoles, at('poles') + 0.05, end('poles') + 0.2, 780, 385);
  d.pop(gLines, at('lines') + 0.05, end('lines') + 0.2, 780, 385);
  d.pop(gPat, at('patterns') + 0.05, end('patterns') + 0.2, 780, 385);
  d.pop(gDom, at('domains') + 0.05, end('domains') + 0.2, 780, 385);
  d.pop(gInd, at('induced') + 0.05, end('induced') + 0.2, 780, 385);
  d.pop(gHS, at('hardsoft') + 0.05, end('hardsoft') + 0.2, 780, 385);
  d.pop(gMD, at('magdemag') + 0.05, end('magdemag') + 0.3, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('poles') && t <= end('poles') + 0.3) {
      const w = wave(t, 1.8);
      tr(repL, -238 - w * 22, -74); tr(repR, -104 + w * 22, -74);
      tr(attL, 102 + w * 18, -74); tr(attR, 240 - w * 18, -74);
    }
    if (t >= at('lines') && t <= end('lines') + 0.3) {
      const cyc = ((t - at('lines')) * 0.45) % 1;
      const bx = lerp(-98, 98, cyc);
      const by = -26 - Math.sin(cyc * Math.PI) * 74;
      attr(fieldBead, 'cx', bx); attr(fieldBead, 'cy', by);
      comps.forEach(([cg, ang], idx) => tr(cg.ndl, 0, 0, 1, ang + Math.sin(t * 4 + idx) * 4));
    }
    if (t >= at('patterns') && t <= end('patterns') + 0.3) {
      tr(neutDot, 0, 0, 1); // keep neutral dot pulsing softly via opacity
      op(neutDot, 0.65 + 0.35 * Math.sin(t * 5));
    }
    if (t >= at('domains') && t <= end('domains') + 0.3) {
      const split = P(t, mid('domains', 0.22), 0.9, easeOut);
      tr(domL, lerp(-115, -165, split), -34);
      tr(domR, lerp(115, 165, split), -34);
      op(cutLine, 1 - split * 0.7);
    }
    if (t >= at('induced') && t <= end('induced') + 0.3) {
      const f = P(t, mid('induced', 0.2), 0.9, easeOut);
      tr(ironBar, lerp(165, 125, f), -36);
      op(indS, f); op(indN, f); pullArr.set(f);
    }
    if (t >= at('hardsoft') && t <= end('hardsoft') + 0.3) {
      const off = P(t, mid('hardsoft', 0.42), 0.7, easeOut);
      setText(fieldStatus.label, off > 0.35 ? 'EXTERNAL FIELD: SWITCHED OFF!' : 'EXTERNAL MAGNETIC FIELD: ON');
      attr(fieldStatus.box, 'fill', off > 0.35 ? '#7F1D1D' : '#14532D');
      attr(fieldStatus.box, 'stroke', off > 0.35 ? '#FF6B6B' : '#56D69B');
      softArrows.forEach(a => tr(a.ag, a.x, a.y, 1, a.randAng * off));
    }
  };
});
