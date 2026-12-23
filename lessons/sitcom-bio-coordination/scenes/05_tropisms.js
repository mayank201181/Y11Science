/* Scene 5: Plant tropisms, auxin & commercial uses.
   Showpiece: Animated Phototropism Auxin Shaded-Side Elongation Bend showing sun rays, auxin migrating
   to the shaded flank, longer shaded cells bending the shoot toward light, plus Horizontal Root-vs-Shoot
   Gravitropism paradox, 3-Column Auxin Control Experiment Bench, and Commercial Synthetic Auxins. */
scene('tropisms', S => {
  const { at, end, mid } = S;
  const d = sci11Director(S);

  d.add('stage', sci11StageBg(d.bg));
  d.who('rohan'); d.who('dr_patel'); d.who('cell'); d.who('mole');

  // 1. Tropisms overview matrix ('trop')
  const tropPanel = sci11Steps(d.fg, 'PLANT TROPISMS — DIRECTIONAL GROWTH RESPONSES', [
    ['Phototropism', '**Light:** Shoots **positive** (towards) · Roots neg.'],
    ['Gravitropism', '**Gravity:** Roots **positive** (down) · Shoots up (neg.)'],
    ['No nerves!', 'Plants coordinate via hormone **auxin (IAA)**'],
    ['Direction', '**Positive** = towards stimulus · **Negative** = away'],
  ], { w: 720, stroke: SCI11.emerald });

  // 2. SHOWPIECE: Animated Phototropism Auxin Shaded-Side Elongation Bend ('photo')
  const photoPanel = G(d.fg);
  E('rect', { x: -355, y: -235, width: 710, height: 470, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.emerald, 'stroke-width': 4 }, photoPanel);
  T(photoPanel, 0, -190, 'PHOTOTROPISM — AUXIN SHADED-SIDE ELONGATION', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Glowing sun on upper-left shining diagonal light rays
  const sunG = sun(photoPanel, 34); tr(sunG, -268, -104);
  for (let i = 0; i < 3; i++) {
    arrow(photoPanel, -218, -82 + i * 24, -122, -40 + i * 26, { color: '#FFE45C', width: 4, head: 12 });
  }
  T(photoPanel, -245, 22, 'One-sided\nLIGHT', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C', lh: 22 });
  // Pot & soil at bottom centre-left
  E('rect', { x: -115, y: 74, width: 150, height: 42, rx: 8, fill: '#7C2D12', stroke: '#C2410C', 'stroke-width': 3 }, photoPanel);
  T(photoPanel, -40, 102, 'Soil', { size: 17, weight: 800, anchor: 'middle', fill: '#FDE68A' });
  // Animated curved shoot bending towards light (left)
  const shootPath = E('path', { d: '', fill: 'rgba(34,197,94,0.28)', stroke: '#22C55E', 'stroke-width': 5, 'stroke-linejoin': 'round' }, photoPanel);
  // Visible cell stack on shaded (right) vs lit (left) side
  const shadedCells = G(photoPanel);
  const litCells = G(photoPanel);
  for (let i = 0; i < 4; i++) {
    E('rect', { x: -24, y: 40 - i * 32, width: 22, height: 28, rx: 4, fill: 'rgba(245,183,49,0.28)', stroke: '#FFE45C', 'stroke-width': 2 }, shadedCells);
    E('rect', { x: -56, y: 46 - i * 22, width: 22, height: 18, rx: 4, fill: 'rgba(86,214,155,0.22)', stroke: '#56D69B', 'stroke-width': 2 }, litCells);
  }
  // Auxin dots migrating to shaded (right) flank
  const auxDots = [];
  for (let i = 0; i < 8; i++) auxDots.push(E('circle', { r: 6, fill: ball('#FFE45C', '#D97706') }, photoPanel));
  // Right-side step callouts
  const pSteps = [
    ['1. Shoot tip makes auxin (IAA)', '#FFE45C', -106],
    ['2. Migrates to SHADED side', '#F5B731', -58],
    ['3. Shaded cells ELONGATE more', '#56D69B', -10],
    ['4. Shoot bends TOWARDS light!', '#38BDF8', 38],
  ];
  pSteps.forEach(([txt, col, y]) => {
    E('rect', { x: 42, y: y - 22, width: 294, height: 38, rx: 10, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2 }, photoPanel);
    T(photoPanel, 189, y + 4, txt, { size: 16.5, weight: 800, anchor: 'middle', fill: col });
  });
  // Bottom myth-buster bar
  const auxGuard = chip(photoPanel, 'CELL ELONGATION (NOT mitosis!)  ·  Light NEVER destroys auxin!', { size: 16.5, fill: '#7F1D1D', stroke: '#FF6B6B', sw: 2.5, color: '#FFFFFF' });
  tr(auxGuard, 0, 178);

  // 3. Horizontal Seedling Gravitropism Paradox ('grav')
  const gravPanel = G(d.fg);
  E('rect', { x: -355, y: -235, width: 710, height: 470, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.violet, 'stroke-width': 4 }, gravPanel);
  T(gravPanel, 0, -190, 'HORIZONTAL SEEDLING IN DARK — GRAVITROPISM PARADOX', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Gravity arrow in centre
  arrow(gravPanel, 0, -148, 0, -96, { color: '#A78BFA', width: 5, head: 14 });
  T(gravPanel, 0, -72, 'Gravity pulls AUXIN to LOWER side of BOTH organs', { size: 18, weight: 800, anchor: 'middle', fill: '#C4B5FD' });
  // Left box: SHOOT bends UP
  E('rect', { x: -330, y: -48, width: 316, height: 248, rx: 16, fill: 'rgba(34,197,94,0.12)', stroke: '#56D69B', 'stroke-width': 3 }, gravPanel);
  T(gravPanel, -172, -16, 'SHOOT (Neg. Gravitropism)', { size: 18.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  E('path', { d: 'M-282,76 Q-168,76 -112,18', fill: 'none', stroke: '#22C55E', 'stroke-width': 18, 'stroke-linecap': 'round' }, gravPanel);
  T(gravPanel, -172, 126, 'High auxin on lower side', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(gravPanel, -172, 152, 'PROMOTES elongation →', { size: 17, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(gravPanel, -172, 178, 'Lower side longer → bends UP!', { size: 16.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  // Right box: ROOT bends DOWN
  E('rect', { x: 14, y: -48, width: 316, height: 248, rx: 16, fill: 'rgba(245,183,49,0.12)', stroke: '#F5B731', 'stroke-width': 3 }, gravPanel);
  T(gravPanel, 172, -16, 'ROOT (Pos. Gravitropism)', { size: 18.5, weight: 800, anchor: 'middle', fill: '#F5B731' });
  E('path', { d: 'M62,36 Q176,36 232,96', fill: 'none', stroke: '#D97706', 'stroke-width': 16, 'stroke-linecap': 'round' }, gravPanel);
  T(gravPanel, 172, 126, 'High auxin on lower side', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(gravPanel, 172, 152, 'INHIBITS elongation →', { size: 17, weight: 800, anchor: 'middle', fill: '#FF6B6B' });
  T(gravPanel, 172, 178, 'Upper side longer → bends DOWN!', { size: 16.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  // 4. 3-Column Auxin Control Experiment Bench ('exp')
  const expPanel = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.sky, 'stroke-width': 4 }, expPanel);
  T(expPanel, 0, -184, 'CLASSIC AUXIN CONTROL EXPERIMENTS', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const expCols = [
    [-222, '1. Tip Removed', '#FF6B6B', 'No bending!\nProves shoot tip\nproduces signal'],
    [0, '2. Mica Barrier', '#38BDF8', 'No bending!\nBlocks sideways\nauxin drift'],
    [222, '3. Off-Centre Agar', '#56D69B', 'Bends away in dark!\nProves chemical\ndrives elongation'],
  ];
  expCols.forEach(([cx, hd, col, txt], idx) => {
    E('rect', { x: cx - 102, y: -144, width: 204, height: 318, rx: 16, fill: 'rgba(255,255,255,0.05)', stroke: col, 'stroke-width': 3 }, expPanel);
    T(expPanel, cx, -110, hd, { size: 18.5, weight: 800, anchor: 'middle', fill: col });
    // Mini shoot illustration
    if (idx === 0) {
      E('rect', { x: cx - 16, y: -56, width: 32, height: 92, rx: 4, fill: '#22C55E' }, expPanel);
      E('line', { x1: cx - 26, y1: -62, x2: cx + 26, y2: -62, stroke: '#FF6B6B', 'stroke-width': 3, 'stroke-dasharray': '5 4' }, expPanel);
    } else if (idx === 1) {
      E('rect', { x: cx - 16, y: -74, width: 32, height: 110, rx: 14, fill: '#22C55E' }, expPanel);
      E('line', { x1: cx, y1: -86, x2: cx, y2: -12, stroke: '#BAE6FD', 'stroke-width': 5 }, expPanel);
    } else {
      E('path', { d: `M${cx - 10},36 Q${cx - 8},-24 ${cx - 32},-62`, fill: 'none', stroke: '#22C55E', 'stroke-width': 26, 'stroke-linecap': 'round' }, expPanel);
      E('rect', { x: cx - 26, y: -82, width: 22, height: 14, rx: 3, fill: '#FFE45C', stroke: '#B45309', 'stroke-width': 2 }, expPanel);
    }
    T(expPanel, cx, 78, txt, { size: 16.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB, lh: 24 });
  });

  // 5. Commercial uses of synthetic auxins ('comm')
  const cComm = sci11Compare(d.fg,
    { title: 'ROOTING POWDER (extra)', col: SCI11.emerald, body: '• Synthetic auxin on cut stems\n• Stimulates rapid **adventitious roots**\n• Clones desirable plants quickly without seeds' },
    { title: 'WEEDKILLERS (extra)', col: SCI11.gold, body: '• High-dose synthetic auxin spray\n• **Broad-leaved weeds (dicots)** grow uncontrollably & die\n• Narrow-leaved **grasses & crops** spared!' },
    { w: 720 });

  d.shot(0, { set: 'stage', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('photo') - 0.05, { set: 'stage', cast: { cell: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('grav') - 0.05, { set: 'stage', cast: { mole: { x: 205, y: 475, s: 0.96, mood: 'smug' } } })
    .shot(at('exp') - 0.05, { set: 'stage', cast: { rohan: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('comm') - 0.05, { conf: 'dr_patel', cast: { dr_patel: { x: 245, y: 455, s: 1.0, mood: 'happy' } } });

  d.pop(tropPanel, at('trop') + 0.05, end('trop') + 0.2, 780, 385);
  d.pop(photoPanel, at('photo') + 0.05, end('photo') + 0.2, 780, 385);
  d.pop(gravPanel, at('grav') + 0.05, end('grav') + 0.2, 780, 385);
  d.pop(expPanel, at('exp') + 0.05, end('exp') + 0.2, 780, 385);
  d.pop(cComm, at('comm') + 0.06, end('comm') + 0.3, 785, 385);

  return t => {
    d.upd(t);
    if (t >= at('trop') && t <= end('trop') + 0.3) {
      tropPanel.step(1 + 3 * P(t, at('trop') + 0.4, 5.5, linear));
    }
    if (t >= at('photo') && t <= end('photo') + 0.3) {
      sunG.upd(t);
      const bend = P(t, mid('photo', 0.2), 2.8, easeOut);
      const tipX = lerp(-40, -106, bend), tipY = lerp(-102, -88, bend);
      attr(shootPath, 'd', `M-62,74 Q-62,-18 ${(tipX - 18).toFixed(1)},${tipY.toFixed(1)} Q${tipX.toFixed(1)},${(tipY - 24).toFixed(1)} ${(tipX + 20).toFixed(1)},${tipY.toFixed(1)} Q-12,-10 -18,74 Z`);
      tr(shadedCells, lerp(0, -14, bend), 0, 1, lerp(0, -16, bend));
      tr(litCells, lerp(0, -14, bend), 0, 1, lerp(0, -16, bend));
      auxDots.forEach((c, i) => {
        const u = (t * 0.45 + i / 8) % 1;
        const ax = lerp(-42, -16, Math.min(1, u * 1.6)) - bend * (1 - u) * 34;
        const ay = lerp(-86, 56, u);
        attr(c, 'cx', ax); attr(c, 'cy', ay);
      });
    }
  };
});
