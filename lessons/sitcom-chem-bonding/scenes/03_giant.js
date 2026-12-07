/* Scene 3: Giant covalent structures & carbon allotropes (Diamond, Graphite, C60 Fullerene, SiO2).
   SHOWPIECE 3A: Diamond 4-Bond Tetrahedral Network.
   SHOWPIECE 3B: Graphite 3-Bond Hexagonal Sliding Layers + Glowing Delocalised Electrons racing along layers.
   SHOWPIECE 3C: C60 Buckminsterfullerene Rolling Football Cages (SIMPLE MOLECULAR!) with weak dashed IMFs +
   trapped electrons barrier. Plus Silicon(IV) Oxide (SiO2) vs Ice/CO2 & 3-Column Carbon Allotrope Scoreboard. */
scene('giant', S => {
  const { at, end, mid } = S;
  const d = sci11Director(S);

  d.add('room', sci11Room(d.bg));
  d.add('stage', sci11StageBg(d.bg));
  d.who('rohan'); d.who('dr_patel'); d.who('mole'); d.who('joule'); d.who('cell');

  // 1. Definition card ('intro')
  const cIntro = sci11Card(d.fg,
    '**GIANT COVALENT (MACROMOLECULAR) LATTICE:**\n• Millions of atoms joined by **strong covalent bonds** throughout — **zero small molecules**!\n• **ALLOTROPES:** different structural forms of the **same element** in the same physical state.',
    { w: 710, size: 24, tab: 'GIANT COVALENT & ALLOTROPES', tabCol: '#0F766E', stroke: SCI11.accent, boldFill: '#FFE45C' });

  // 2. SHOWPIECE 3A: Diamond 4-Bond Tetrahedral Network ('diam')
  const diamG = G(d.fg);
  E('rect', { x: -355, y: -232, width: 710, height: 464, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.sky, 'stroke-width': 4 }, diamG);
  T(diamG, 0, -186, 'DIAMOND — GIANT COVALENT 3D TETRAHEDRAL NETWORK', { size: 20, weight: 800, anchor: 'middle', fill: '#38BDF8' });

  // Rigid 3D tetrahedral carbon lattice on left half
  const dNet = G(diamG); tr(dNet, -178, 16);
  const dNodes = [
    [0, -10], [-74, -74], [74, -74], [-74, 62], [74, 62],
    [-128, -22], [128, -22], [0, -126], [0, 114],
  ];
  const dEdges = [[0, 1], [0, 2], [0, 3], [0, 4], [1, 5], [1, 7], [2, 6], [2, 7], [3, 5], [3, 8], [4, 6], [4, 8]];
  dEdges.forEach(([a, b]) => {
    E('line', { x1: dNodes[a][0], y1: dNodes[a][1], x2: dNodes[b][0], y2: dNodes[b][1], stroke: '#38BDF8', 'stroke-width': 5, 'stroke-linecap': 'round' }, dNet);
  });
  dNodes.forEach(([x, y], idx) => {
    const r = idx === 0 ? 22 : 16;
    E('circle', { cx: x, cy: y, r, fill: idx === 0 ? '#FFE45C' : '#0284C7', stroke: '#FFFFFF', 'stroke-width': 2.5 }, dNet);
    T(dNet, x, y + (idx === 0 ? 7 : 5), 'C', { size: idx === 0 ? 18 : 14, weight: 800, anchor: 'middle', fill: idx === 0 ? '#0F172A' : '#FFFFFF' });
  });
  const dPulse = E('circle', { cx: 0, cy: -10, r: 34, fill: 'none', stroke: '#FFE45C', 'stroke-width': 3 }, dNet);
  T(diamG, -178, 182, 'Each C forms 4 strong covalent bonds', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Right stats column
  const dStats = [
    ['EXTREMELY HARD', 'Rigid 3D network · cutting tools & drill bits', '#56D69B', -98],
    ['VERY HIGH MP (>3500 °C)', 'Countless strong C–C bonds to break', '#FFE45C', 2],
    ['DOES NOT CONDUCT', 'All 4 outer e⁻ locked in bonds (0 free e⁻)', '#FF6B6B', 102],
  ];
  dStats.forEach(([head, sub, col, y]) => {
    E('rect', { x: 4, y: y - 36, width: 332, height: 78, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.5 }, diamG);
    T(diamG, 170, y - 6, head, { size: 19, weight: 800, anchor: 'middle', fill: col });
    T(diamG, 170, y + 24, sub, { size: 14.2, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  });

  // 3. SHOWPIECE 3B: Graphite 3-Bond Sliding Layers + Delocalised Electrons ('graph1' + 'graph2')
  const grG = G(d.fg);
  E('rect', { x: -355, y: -234, width: 710, height: 468, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.emerald, 'stroke-width': 4 }, grG);
  T(grG, 0, -190, 'GRAPHITE — HEXAGONAL LAYERS + DELOCALISED ELECTRONS', { size: 19.5, weight: 800, anchor: 'middle', fill: '#56D69B' });

  const makeHexLayer = (parent, yCenter) => {
    const g = G(parent); tr(g, 0, yCenter);
    const xs = [-225, -135, -45, 45, 135, 225];
    // Draw flat perspective hexagonal ribbon
    for (let i = 0; i < xs.length - 1; i++) {
      const x0 = xs[i], x1 = xs[i + 1], xm = (x0 + x1) / 2;
      const pts = `${x0},0 ${xm - 18},-22 ${xm + 18},-22 ${x1},0 ${xm + 18},22 ${xm - 18},22`;
      E('polygon', { points: pts, fill: 'rgba(86,214,155,0.14)', stroke: '#56D69B', 'stroke-width': 3.5, 'stroke-linejoin': 'round' }, g);
      [[x0, 0], [xm - 18, -22], [xm + 18, -22], [xm + 18, 22], [xm - 18, 22]].forEach(([cx, cy]) => {
        E('circle', { cx, cy, r: 6.5, fill: '#34D399', stroke: '#0F172A', 'stroke-width': 1.5 }, g);
      });
    }
    E('circle', { cx: xs[xs.length - 1], cy: 0, r: 6.5, fill: '#34D399', stroke: '#0F172A', 'stroke-width': 1.5 }, g);
    return g;
  };
  const topLayer = makeHexLayer(grG, -78);
  const botLayer = makeHexLayer(grG, 44);

  // Weak vertical dashed forces between layers
  const weakG = G(grG);
  [-180, -90, 0, 90, 180].forEach(x => {
    E('line', { x1: x, y1: -50, x2: x, y2: 18, stroke: '#F5B731', 'stroke-width': 3, 'stroke-dasharray': '5 6' }, weakG);
  });
  T(grG, 0, -14, 'Weak forces between layers → layers SLIDE easily (soft / lubricant / pencils)', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Glowing delocalised electrons zipping along layers (visible strongly during graph2)
  const delocG = G(grG);
  const eDots = [];
  for (let i = 0; i < 10; i++) {
    const eg = G(delocG);
    E('circle', { r: 14, fill: glow('#FFE45C') }, eg);
    E('circle', { r: 6.5, fill: '#FFE45C', stroke: '#0F172A', 'stroke-width': 1.5 }, eg);
    T(eg, 0, 3.5, 'e⁻', { size: 9, weight: 800, anchor: 'middle', fill: '#0F172A' });
    eDots.push({ eg, row: i < 5 ? -78 : 44, base: (i % 5) / 5 });
  }

  const grFoot1 = chip(grG, '3 strong C–C bonds/C → VERY HIGH MP  ·  Weak interlayer forces → SOFT', { size: 16.5, fill: '#14532D', stroke: '#56D69B', sw: 2.5, color: '#FFFFFF' });
  tr(grFoot1, 0, 128);
  const grFoot2 = chip(grG, '1 DELOCALISED e⁻ per C moves along layers → CONDUCTS (electrodes & graphene!)', { size: 16, fill: '#0C4A6E', stroke: '#38BDF8', sw: 2.5, color: '#FFE45C' });
  tr(grFoot2, 0, 184);

  // 4. SHOWPIECE 3C: C60 Buckminsterfullerene Football Cages ('c60a' + 'c60b')
  const c60G = G(d.fg);
  E('rect', { x: -355, y: -234, width: 710, height: 468, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.gold, 'stroke-width': 4 }, c60G);
  T(c60G, 0, -190, 'BUCKMINSTERFULLERENE (C₆₀) — SIMPLE MOLECULAR, NOT GIANT!', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const makeBucky = (parent, r) => {
    const g = G(parent);
    E('circle', { r, fill: ball('#334155', '#0F172A'), stroke: '#F5B731', 'stroke-width': 3.5 }, g);
    // Central pentagon + radiating spokes to evoke 60-atom soccer ball cage
    let pPts = '';
    for (let i = 0; i < 5; i++) {
      const a = -Math.PI / 2 + i * TAU / 5;
      const px = Math.cos(a) * r * 0.38, py = Math.sin(a) * r * 0.38;
      pPts += `${px.toFixed(1)},${py.toFixed(1)} `;
      const ox = Math.cos(a) * r * 0.88, oy = Math.sin(a) * r * 0.88;
      E('line', { x1: px, y1: py, x2: ox, y2: oy, stroke: '#F5B731', 'stroke-width': 2.4 }, g);
      const a2 = a + TAU / 10;
      const mx = Math.cos(a2) * r * 0.72, my = Math.sin(a2) * r * 0.72;
      E('line', { x1: ox, y1: oy, x2: mx, y2: my, stroke: '#94A3B8', 'stroke-width': 2 }, g);
      const a3 = a - TAU / 10;
      const nx = Math.cos(a3) * r * 0.72, ny = Math.sin(a3) * r * 0.72;
      E('line', { x1: ox, y1: oy, x2: nx, y2: ny, stroke: '#94A3B8', 'stroke-width': 2 }, g);
    }
    E('polygon', { points: pPts, fill: 'rgba(245,183,49,0.22)', stroke: '#FFE45C', 'stroke-width': 2.6 }, g);
    return g;
  };
  const buckyL = makeBucky(c60G, 58);
  const buckyR = makeBucky(c60G, 58);
  const buckyLblL = T(c60G, -142, 62, 'C₆₀ cage (60 C)', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const buckyLblR = T(c60G, 142, 62, 'C₆₀ cage (60 C)', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const c60Imf = E('line', { x1: -66, y1: -26, x2: 66, y2: -26, stroke: '#F5B731', 'stroke-width': 4, 'stroke-dasharray': '7 6' }, c60G);
  const c60ImfLbl = T(c60G, 0, -56, 'Weak IMFs between cages', { size: 17, weight: 800, anchor: 'middle', fill: '#F5B731' });

  // Trapped electrons circling their own cage + red barrier between cages (c60b)
  const trapG = G(c60G);
  const orbL = E('circle', { r: 7, fill: '#FFE45C', stroke: '#0F172A', 'stroke-width': 1.5 }, trapG);
  const orbR = E('circle', { r: 7, fill: '#FFE45C', stroke: '#0F172A', 'stroke-width': 1.5 }, trapG);
  E('line', { x1: 0, y1: -92, x2: 0, y2: 40, stroke: '#EF4444', 'stroke-width': 5, 'stroke-dasharray': '8 6' }, trapG);
  const barChip = chip(trapG, 'e⁻ CANNOT JUMP BETWEEN CAGES!', { size: 17, fill: '#7F1D1D', stroke: '#EF4444', sw: 2.5, color: '#FFE45C' });
  tr(barChip, 0, -118);

  const c60Note1 = chip(c60G, 'Lower sublimation MP (~600 °C) & soft: weak IMFs between rolling C₆₀ spheres', { size: 16, fill: 'rgba(245,183,49,0.18)', stroke: '#F5B731', sw: 2.5, color: '#FFFFFF' });
  tr(c60Note1, 0, 128);
  const c60Note2 = chip(c60G, 'POOR CONDUCTOR IN BULK · NEVER WRITE "WEAK COVALENT BONDS"!', { size: 16.5, fill: '#7F1D1D', stroke: '#FF6B6B', sw: 2.5, color: '#FFE45C' });
  tr(c60Note2, 0, 184);

  // 5. Silicon(IV) Oxide (SiO2) vs Ice & CO2 ('sio2')
  const sioG = G(d.fg);
  E('rect', { x: -355, y: -228, width: 710, height: 456, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.accent, 'stroke-width': 4 }, sioG);
  T(sioG, 0, -184, 'SILICON(IV) OXIDE (SiO₂) vs ICE (H₂O) & CO₂', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left: Giant covalent SiO2
  E('rect', { x: -332, y: -144, width: 326, height: 304, rx: 16, fill: 'rgba(56,189,248,0.12)', stroke: '#38BDF8', 'stroke-width': 2.5 }, sioG);
  T(sioG, -169, -110, 'SiO₂ — GIANT COVALENT', { size: 19, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  const siX = -169, siY = -22;
  const oPos = [[-60, -40], [60, -40], [-60, 40], [60, 40]];
  oPos.forEach(([ox, oy]) => {
    E('line', { x1: siX, y1: siY, x2: siX + ox, y2: siY + oy, stroke: '#94A3B8', 'stroke-width': 4 }, sioG);
    E('circle', { cx: siX + ox, cy: siY + oy, r: 15, fill: '#EF4444', stroke: '#FFFFFF', 'stroke-width': 2 }, sioG);
    T(sioG, siX + ox, siY + oy + 5, 'O', { size: 14, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  });
  E('circle', { cx: siX, cy: siY, r: 21, fill: '#38BDF8', stroke: '#FFFFFF', 'stroke-width': 2.5 }, sioG);
  T(sioG, siX, siY + 6, 'Si', { size: 17, weight: 800, anchor: 'middle', fill: '#0F172A' });
  T(sioG, -169, 68, '1 Si → 4 O  ·  1 O → 2 Si\nMP ≈ 1710 °C · Very hard\nGlass & optical fibres · Insulator', { size: 16.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });

  // Right: Simple molecular Ice & CO2
  E('rect', { x: 10, y: -144, width: 322, height: 304, rx: 16, fill: 'rgba(245,183,49,0.12)', stroke: '#F5B731', 'stroke-width': 2.5 }, sioG);
  T(sioG, 171, -110, 'H₂O & CO₂ — SIMPLE MOLECULAR', { size: 16, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const m1 = molH2O(sioG, 15); tr(m1, 102, -32);
  const m2 = molH2O(sioG, 15); tr(m2, 234, -32);
  E('line', { x1: 126, y1: -32, x2: 208, y2: -32, stroke: '#F5B731', 'stroke-width': 3.5, 'stroke-dasharray': '6 5' }, sioG);
  const c1 = molCO2(sioG, 13); tr(c1, 171, 20);
  T(sioG, 171, 74, 'Ice melts at 0 °C\nCO₂ sublimes at −78 °C\nOnly weak IMFs overcome!', { size: 17, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  T(sioG, 0, 196, 'Difference = GIANT network vs SIMPLE molecules (never say "stronger bonds"!)', { size: 15.5, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  // 6. 3-Column Carbon Allotropes Scoreboard ('trio')
  const trioG = G(d.fg);
  E('rect', { x: -355, y: -222, width: 710, height: 444, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.violet, 'stroke-width': 4 }, trioG);
  T(trioG, 0, -176, 'EDEXCEL 4CH1 CARBON ALLOTROPES SCOREBOARD', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const cols = [
    [-228, 'DIAMOND', 'Giant Covalent', ['4 C–C bonds/C', 'MP > 3500 °C', 'Extremely hard', '0 free e⁻ → NO'], '#38BDF8'],
    [0, 'GRAPHITE', 'Giant Layers', ['3 C–C bonds/C', 'Very high MP', 'Soft: layers slide', '1 free e⁻/C → YES!'], '#56D69B'],
    [228, 'C₆₀ FULLERENE', 'Simple Molecular', ['60-atom cages', 'Lower MP (~600 °C)', 'Soft: spheres roll', 'e⁻ stuck → POOR'], '#F5B731'],
  ];
  cols.forEach(([cx, head, sub, pts, col]) => {
    E('rect', { x: cx - 106, y: -136, width: 212, height: 326, rx: 16, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 3 }, trioG);
    T(trioG, cx, -98, head, { size: 20, weight: 800, anchor: 'middle', fill: col });
    T(trioG, cx, -68, sub, { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
    E('line', { x1: cx - 86, y1: -50, x2: cx + 86, y2: -50, stroke: col, 'stroke-width': 2, opacity: 0.5 }, trioG);
    pts.forEach((p, idx) => T(trioG, cx, -12 + idx * 52, p, { size: 17, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB }));
  });

  d.shot(0, { set: 'room', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('diam') - 0.05, { set: 'stage', cast: { mole: { x: 205, y: 475, s: 0.96, mood: 'smug' } } })
    .shot(at('graph1') - 0.05, { set: 'stage', cast: { mole: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('graph2') - 0.05, { set: 'stage', cast: { joule: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('c60a') - 0.05, { set: 'stage', cast: { cell: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('c60b') - 0.05, { conf: 'dr_patel', cast: { dr_patel: { x: 245, y: 455, s: 1.0, mood: 'deadpan' } } })
    .shot(at('sio2') - 0.05, { set: 'stage', cast: { rohan: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('trio') - 0.05, { conf: 'mole', cast: { mole: { x: 245, y: 440, s: 1.0, mood: 'smug' } } });

  d.pop(cIntro, at('intro') + 0.06, end('intro') + 0.2, 780, 365);
  d.pop(diamG, at('diam') + 0.05, end('diam') + 0.2, 780, 385);
  d.pop(grG, at('graph1') + 0.05, end('graph2') + 0.2, 780, 386);
  d.pop(c60G, at('c60a') + 0.05, end('c60b') + 0.2, 780, 386);
  d.pop(sioG, at('sio2') + 0.06, end('sio2') + 0.2, 780, 385);
  d.pop(trioG, at('trio') + 0.06, end('trio') + 0.3, 785, 385);

  return t => {
    d.upd(t);
    // Diamond pulse
    if (t >= at('diam') && t <= end('diam') + 0.3) {
      const k = 1 + 0.14 * Math.sin(t * 4);
      attr(dPulse, 'r', 30 * k);
      op(dPulse, 0.4 + 0.5 * wave(t, 1.4));
    }
    // Graphite sliding top layer + delocalised electron stream
    if (t >= at('graph1') && t <= end('graph2') + 0.3) {
      const slide = Math.sin(t * 2.1) * 34;
      tr(topLayer, slide, -78);
      tr(botLayer, -slide * 0.25, 44);
      const onE = P(t, at('graph2') - 0.05, 0.4);
      op(delocG, onE);
      op(grFoot2, onE);
      eDots.forEach(({ eg, row, base }) => {
        const u = ((t * 0.42 + base) % 1);
        const x = lerp(-230, 230, u);
        const y = row + Math.sin(u * TAU * 2) * 8;
        tr(eg, x, y);
      });
    }
    // C60 rolling spheres + trapped electrons
    if (t >= at('c60a') && t <= end('c60b') + 0.3) {
      const sep = ease(clamp((t - mid('c60a', 0.25)) / 1.4));
      const lx = lerp(-126, -158, sep), rx = lerp(126, 158, sep);
      const rot = (t - at('c60a')) * 32;
      tr(buckyL, lx, -26, 1, rot);
      tr(buckyR, rx, -26, 1, -rot);
      attr(buckyLblL, 'x', lx);
      attr(buckyLblR, 'x', rx);
      attr(c60Imf, 'x1', lx + 64); attr(c60Imf, 'x2', rx - 64);
      const onTrap = P(t, at('c60b') - 0.05, 0.35);
      op(c60Imf, 1 - onTrap * 0.7);
      op(c60ImfLbl, 1 - onTrap);
      op(trapG, onTrap);
      op(c60Note2, onTrap);
      const ang = t * 3.8;
      tr(orbL, lx + Math.cos(ang) * 70, -26 + Math.sin(ang) * 70);
      tr(orbR, rx + Math.cos(-ang) * 70, -26 + Math.sin(-ang) * 70);
    }
  };
});
