/* Scene 5: Potato core graph & SA:V ratio.
   Potato practical method & controlled variables; Exact worked % change in mass (+12.5% and -15.0%);
   Bespoke Animated Potato % Change in Mass Graph crossing 0% at 0.4 mol/dm³ (isotonic point);
   SA:V = 6/l scaling card (1 cm -> 6:1, 2 cm -> 3:1, 4 cm -> 1.5:1);
   Bespoke Animated Pink Agar Cube Diffusion Race (1 cm vs 2 cm vs 3 cm);
   Large-organism exchange surfaces panel (alveoli, villi/microvilli, gill lamellae, root hairs). */
scene('practicals', S => {
  const { at, end, mid } = S;
  const d = sci11Director(S);

  d.add('room', sci11Room(d.bg));
  d.add('stage', sci11StageBg(d.bg));
  d.who('rohan'); d.who('dr_patel'); d.who('cell'); d.who('mole'); d.who('joule');

  // 1. Potato Practical Method + Controls (method + controls)
  const sMethod = sci11Steps(d.fg, 'POTATO CYLINDER OSMOSIS PRACTICAL', [
    ['1. CUT & BLOT', 'Equal cylinders · **blot dry** · initial **4.0 g**'],
    ['2. SOAK 30 MIN', 'Place in **0.0, 0.2, 0.4, 0.6, 0.8 mol/dm³**'],
    ['3. RE-WEIGH', '**Blot dry** surface water · record final mass'],
    ['4. CONTROLS', 'Constant **temp, time, volume & size**!'],
  ], { w: 730, stroke: SCI11.accent });

  // 2. Worked % Change in Mass Arithmetic ('calc')
  const sCalc = sci11Steps(d.fg, '% CHANGE IN MASS = (FINAL − INITIAL) ÷ INITIAL × 100', [
    ['WHY %?', 'Fair comparison for different **starting masses**'],
    ['0.0 mol/dm³', '(4.5 − 4.0) ÷ 4.0 × 100 = **+12.5%** (gain)'],
    ['0.8 mol/dm³', '(3.4 − 4.0) ÷ 4.0 × 100 = **−15.0%** (loss)'],
    ['GOLDEN RULE', 'Divide by **INITIAL** mass · keep **+ / −** sign!'],
  ], { w: 730, stroke: SCI11.gold });

  // 3. Bespoke Animated Potato % Change in Mass Graph ('graph')
  const gGraph = G(d.fg);
  E('rect', { x: -355, y: -235, width: 710, height: 470, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.sky, 'stroke-width': 4 }, gGraph);
  T(gGraph, 0, -190, 'POTATO CORE GRAPH — FINDING THE ISOTONIC POINT', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Axes: x from -240 (0.0) to +260 (0.8), y=0% at y=0, +15% at y=-135, -15% at y=+135 (9 px per 1%)
  const gx = c => -240 + (c / 0.8) * 500;
  const gy = pct => -pct * 8.4;
  // Gridlines
  [-15, -7.5, 0, 7.5, 15].forEach(p_ => {
    const yy = gy(p_);
    E('line', { x1: -240, y1: yy, x2: 270, y2: yy, stroke: p_ === 0 ? '#FFE45C' : 'rgba(148,163,184,0.22)', 'stroke-width': p_ === 0 ? 3.5 : 1.5, 'stroke-dasharray': p_ === 0 ? '' : '5 5' }, gGraph);
    T(gGraph, -254, yy + 6, (p_ > 0 ? '+' : '') + p_ + '%', { size: 16, weight: 700, anchor: 'end', fill: p_ === 0 ? '#FFE45C' : '#94A3B8', font: FB });
  });
  // Y-axis
  E('line', { x1: -240, y1: -142, x2: -240, y2: 148, stroke: '#E2E8F0', 'stroke-width': 3.5 }, gGraph);
  T(gGraph, -240, -154, '% change in mass', { size: 17, weight: 800, anchor: 'middle', fill: '#E2E8F0' });
  // X-axis ticks along y = 0 and labels cleanly below bottom
  [0.0, 0.2, 0.4, 0.6, 0.8].forEach(c => {
    const xx = gx(c);
    E('line', { x1: xx, y1: -6, x2: xx, y2: 6, stroke: '#FFE45C', 'stroke-width': 3 }, gGraph);
    T(gGraph, xx, 174, c.toFixed(1), { size: 17, weight: 800, anchor: 'middle', fill: c === 0.4 ? '#56D69B' : '#CBD5E1' });
  });
  T(gGraph, 15, 206, 'Sucrose concentration (mol/dm³)', { size: 18, weight: 800, anchor: 'middle', fill: '#E2E8F0' });
  // Exact data points from bio-transport-cell-qa-q02: (0.0, +12.5), (0.2, +5.0), (0.4, 0.0), (0.6, -7.5), (0.8, -15.0)
  const dataPts = [[0.0, 12.5], [0.2, 5.0], [0.4, 0.0], [0.6, -7.5], [0.8, -15.0]];
  const lineD = dataPts.map(([c, p_], i) => (i ? 'L' : 'M') + gx(c).toFixed(1) + ',' + gy(p_).toFixed(1)).join(' ');
  const gLine = E('path', { d: lineD, fill: 'none', stroke: '#38BDF8', 'stroke-width': 5, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', pathLength: 1, 'stroke-dasharray': '1 1' }, gGraph);
  const ptEls = dataPts.map(([c, p_]) => {
    const col = p_ > 0 ? '#56D69B' : (p_ < 0 ? '#FF6B6B' : '#FFE45C');
    return E('circle', { cx: gx(c), cy: gy(p_), r: p_ === 0 ? 11 : 8, fill: col, stroke: '#FFFFFF', 'stroke-width': 2.5 }, gGraph);
  });
  // Pulsing isotonic target ring at (0.4, 0%)
  const isoRing = E('circle', { cx: gx(0.4), cy: 0, r: 22, fill: 'none', stroke: '#56D69B', 'stroke-width': 4 }, gGraph);
  const isoTag = chip(gGraph, '0.4 mol/dm³ = ISOTONIC (0% change)', { size: 18, fill: '#14532D', stroke: '#56D69B', sw: 2.5, color: '#FFFFFF' });
  tr(isoTag, 132, -72);
  const isoArr = arrow(gGraph, 62, -46, gx(0.4) + 12, -14, { color: '#56D69B', width: 4, head: 12 });
  T(gGraph, -130, -96, 'Gain mass\n(water IN)', { size: 17, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB, lh: 21 });
  T(gGraph, 215, 72, 'Lose mass\n(water OUT)', { size: 17, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB, lh: 21 });

  // 4. SA:V Formula & Scaling Card ('sav')
  const sSAV = sci11Steps(d.fg, 'SURFACE AREA TO VOLUME RATIO (CUBE: SA:V = 6 ÷ l)', [
    ['1 cm CUBE', 'SA = 6 cm² · V = 1 cm³ → **SA:V = 6 : 1**'],
    ['2 cm CUBE', 'SA = 24 cm² · V = 8 cm³ → **SA:V = 3 : 1**'],
    ['4 cm CUBE', 'SA = 96 cm² · V = 64 cm³ → **SA:V = 1.5 : 1**'],
    ['RULE', 'Volume (**l³**) outgrows SA (**6l²**) → lower **SA:V**'],
  ], { w: 730, stroke: SCI11.gold });

  // 5. Bespoke Animated Pink Agar Cube Diffusion Race ('agar')
  const gAgar = G(d.fg);
  E('rect', { x: -355, y: -235, width: 710, height: 470, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: '#F06A8A', 'stroke-width': 4 }, gAgar);
  T(gAgar, 0, -190, 'PINK AGAR CUBES IN ACID — SA:V + DIFFUSION DISTANCE', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // 3 cubes side-by-side: 1 cm (s=54px), 2 cm (s=108px), 3 cm (s=162px)
  const cubes = [
    { lbl: '1 cm cube', sav: 'SA:V = 6 : 1', dist: '0.5 cm to centre', cx: -235, s: 56, cy: 20 },
    { lbl: '2 cm cube', sav: 'SA:V = 3 : 1', dist: '1.0 cm to centre', cx: -40, s: 112, cy: -8 },
    { lbl: '3 cm cube', sav: 'SA:V = 2 : 1', dist: '1.5 cm to centre', cx: 195, s: 168, cy: -36 },
  ];
  const pinkCores = [];
  cubes.forEach(cb => {
    const topY = cb.cy - cb.s / 2;
    // Clear (decolourised) outer agar shell
    E('rect', { x: cb.cx - cb.s / 2, y: topY, width: cb.s, height: cb.s, rx: 8, fill: 'rgba(226,232,240,0.18)', stroke: '#E2E8F0', 'stroke-width': 3.5 }, gAgar);
    // Shrinking pink alkali core inside as HCl diffuses inward at constant speed!
    const core = E('rect', { x: cb.cx - cb.s / 2, y: topY, width: cb.s, height: cb.s, rx: 5, fill: '#F06A8A', opacity: 0.88 }, gAgar);
    pinkCores.push({ el: core, cx: cb.cx, cy: cb.cy, s: cb.s });
    T(gAgar, cb.cx, -142, cb.lbl, { size: 21, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(gAgar, cb.cx, 92, cb.sav, { size: 20, weight: 800, anchor: 'middle', fill: '#56D69B' });
    T(gAgar, cb.cx, 120, cb.dist, { size: 17, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });
  });
  const agarBadge = chip(gAgar, '1 cm CUBE CLEARS FIRST! (Biggest SA:V + Shortest Trek)', { size: 20, fill: '#14532D', stroke: '#56D69B', sw: 3, color: '#FFFFFF' });
  tr(agarBadge, 0, 178);

  // 6. Specialised Exchange Surfaces Panel ('organs')
  const gOrg = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.emerald, 'stroke-width': 4 }, gOrg);
  T(gOrg, 0, -178, 'SOLVING LOW SA:V — SPECIALISED EXCHANGE SURFACES', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const orgGrid = [
    ['LUNG ALVEOLI', '#38BDF8', -168, -62, 'Millions of tiny air sacs\nHuge SA · 1-cell thin wall'],
    ['GUT VILLI & MICROVILLI', '#56D69B', 168, -62, 'Folded intestinal lining\nHuge SA + active transport'],
    ['FISH GILL LAMELLAE', '#A78BFA', -168, 72, 'Feathery thin gill plates\nFast O₂ uptake from water'],
    ['PLANT ROOT HAIR CELLS', '#F5B731', 168, 72, 'Long thin hair extensions\nOsmosis + mineral uptake'],
  ];
  orgGrid.forEach(([title, col, cx, cy, body]) => {
    E('rect', { x: cx - 154, y: cy - 56, width: 308, height: 112, rx: 14, fill: 'rgba(255,255,255,0.05)', stroke: col, 'stroke-width': 3 }, gOrg);
    T(gOrg, cx, cy - 20, title, { size: 19, weight: 800, anchor: 'middle', fill: col });
    T(gOrg, cx, cy + 12, body, { size: 17, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB, lh: 23 });
  });
  T(gOrg, 0, 178, 'Large organisms pair **exchange surfaces** with **transport systems**!', { size: 19, weight: 800, anchor: 'middle', fill: '#BAE6FD', boldFill: '#FFE45C', font: FB });

  d.shot(0, { set: 'room', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('controls') - 0.05, { set: 'room', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'deadpan' } } })
    .shot(at('calc') - 0.05, { set: 'stage', cast: { joule: { x: 205, y: 475, s: 0.96, mood: 'smug' } } })
    .shot(at('graph') - 0.05, { set: 'stage', cast: { rohan: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('sav') - 0.05, { set: 'stage', cast: { joule: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('agar') - 0.05, { set: 'stage', cast: { mole: { x: 205, y: 475, s: 0.94, mood: 'happy' } } })
    .shot(at('organs') - 0.05, { set: 'stage', cast: { cell: { x: 205, y: 475, s: 0.96, mood: 'happy' } } });

  d.pop(sMethod, at('method') + 0.05, end('controls') + 0.2, 780, 385);
  d.pop(sCalc, at('calc') + 0.05, end('calc') + 0.2, 780, 385);
  d.pop(gGraph, at('graph') + 0.05, end('graph') + 0.2, 780, 385);
  d.pop(sSAV, at('sav') + 0.05, end('sav') + 0.2, 780, 385);
  d.pop(gAgar, at('agar') + 0.05, end('agar') + 0.2, 780, 385);
  d.pop(gOrg, at('organs') + 0.05, end('organs') + 0.3, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('method') && t <= end('controls') + 0.3) {
      const onCtrl = t >= at('controls') - 0.05;
      const f = clamp((t - at('method')) / Math.max(0.1, end('method') - at('method')));
      sMethod.step(onCtrl ? 4 : (1 + f * 2.4));
    }
    if (t >= at('calc') && t <= end('calc') + 0.3) {
      const f = clamp((t - at('calc')) / Math.max(0.1, end('calc') - at('calc')));
      sCalc.step(1 + f * 3.8);
    }
    if (t >= at('graph') && t <= end('graph') + 0.3) {
      const pLine = P(t, at('graph') + 0.2, 2.2, ease);
      gLine.setAttribute('stroke-dashoffset', (1 - pLine).toFixed(4));
      ptEls.forEach((el, i) => op(el, P(t, at('graph') + 0.2 + i * 0.35, 0.3, pop)));
      const pIso = P(t, mid('graph', 0.48), 0.5, pop);
      op(isoTag, pIso); isoArr.set(pIso);
      op(isoRing, pIso * (0.4 + 0.6 * wave(t, 1.1)));
      attr(isoRing, 'r', 18 + 8 * wave(t, 1.1));
    }
    if (t >= at('sav') && t <= end('sav') + 0.3) {
      const f = clamp((t - at('sav')) / Math.max(0.1, end('sav') - at('sav')));
      sSAV.step(1 + f * 3.8);
    }
    if (t >= at('agar') && t <= end('agar') + 0.3) {
      // Acid penetrates inward at the SAME absolute depth (px) in every cube: 0 -> 34 px
      const f = P(t, at('agar') + 0.25, Math.max(2.5, (end('agar') - at('agar')) * 0.72), linear);
      const pen = f * 32; // at pen >= 28, the 1 cm cube (s=56, half=28) is 100% cleared while 3 cm (s=168) still has 104px pink core!
      pinkCores.forEach(c => {
        const rem = Math.max(0, c.s - pen * 2);
        op(c.el, rem > 1 ? 0.88 : 0);
        if (rem > 1) {
          attr(c.el, 'x', c.cx - rem / 2);
          attr(c.el, 'y', c.cy - rem / 2);
          attr(c.el, 'width', rem);
          attr(c.el, 'height', rem);
        }
      });
      op(agarBadge, P(t, mid('agar', 0.55), 0.4, pop));
    }
  };
});
