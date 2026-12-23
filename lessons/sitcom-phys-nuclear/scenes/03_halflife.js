/* Scene 3: Background radiation & half-life curves.
   Background Sources Bar Breakdown (Radon ~50%) -> Half-Life Definition & (1/2)^n Ladder ->
   SHOWPIECE: Animated Exponential Half-Life Decay Curve with Background-Count Subtraction Line ->
   Subtract Background FIRST Drill (1,640 - 40 = 1,600 -> 200 + 40 = 240) ->
   Two Exam Traps (640 -> 80 in 30 min = 10 min; 80 g - 75 g decayed = 5 g remaining -> 9 h) ->
   Half-Life Timescales & Carbon-14 / Uranium-238 Dating Strip. */
scene('halflife', S => {
  const { at, end, mid } = S;
  const d = sci11Director(S);

  d.add('room', sci11Room(d.bg));
  d.add('stage', sci11StageBg(d.bg));
  d.who('rohan'); d.who('dr_patel'); d.who('joule'); d.who('mole');

  // 1. Background Radiation Sources ('bg')
  const bgPanel = G(d.fg);
  E('rect', { x: -358, y: -220, width: 716, height: 440, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.gold, 'stroke-width': 4 }, bgPanel);
  T(bgPanel, 0, -174, 'BACKGROUND RADIATION — MOSTLY NATURAL SOURCES', { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const BG_BARS = [
    ['Radon gas (rocks/soil)', 0.94, '~50% LARGEST!', '#FB7185'],
    ['Rocks & granite buildings', 0.42, 'Natural', '#F5B731'],
    ['Cosmic rays (space)', 0.34, 'Natural', '#38BDF8'],
    ['Food & drink (K-40, C-14)', 0.30, 'Natural', '#34D399'],
    ['Medical X-rays / therapy', 0.36, 'Main ARTIFICIAL', '#A78BFA'],
  ];
  const bgMeters = BG_BARS.map(([lbl, frac, tag, col], i) => {
    const r = G(bgPanel); tr(r, 0, -112 + i * 62);
    T(r, -326, 4, lbl, { size: 17.5, weight: 700, fill: '#F8FAFC', font: FB });
    E('rect', { x: -72, y: -15, width: 256, height: 28, rx: 14, fill: 'rgba(255,255,255,0.08)', stroke: '#334155', 'stroke-width': 2 }, r);
    const bar = E('rect', { x: -72, y: -15, width: 0, height: 28, rx: 14, fill: col }, r);
    T(r, 198, 5, tag, { size: 15.5, weight: 800, fill: col });
    return { bar, w: 256 * frac };
  });
  T(bgPanel, 0, 194, 'Always measure background with NO source & SUBTRACT it from every reading!', { size: 16.5, weight: 800, anchor: 'middle', fill: '#56D69B' });

  // 2. Half-life Definition & (1/2)^n Ladder ('defhl')
  const defPanel = G(d.fg);
  E('rect', { x: -358, y: -214, width: 716, height: 428, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.accent, 'stroke-width': 4 }, defPanel);
  T(defPanel, 0, -168, 'HALF-LIFE (t½) — CONSTANT FOR EACH ISOTOPE', { size: 21, weight: 800, anchor: 'middle', fill: '#2DD4BF' });
  T(defPanel, 0, -126, 'Average time for HALF the unstable nuclei (or activity in Bq) to decay.', { size: 18, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });
  T(defPanel, 0, -94, 'Unaffected by sample mass, temperature, pressure, or chemical form!', { size: 16.5, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });

  const LADDER = [
    ['0 t½', '1', 1.0, '#38BDF8'],
    ['1 t½', '1/2', 0.5, '#2DD4BF'],
    ['2 t½', '1/4', 0.25, '#34D399'],
    ['3 t½', '1/8', 0.125, '#F5B731'],
    ['4 t½', '1/16', 0.0625, '#FB7185'],
  ];
  const ladCols = LADDER.map(([lbl, frac, hFrac, col], i) => {
    const cx = -248 + i * 124;
    const g = G(defPanel); tr(g, cx, 98);
    const bh = Math.max(18, Math.round(138 * hFrac));
    E('rect', { x: -38, y: -bh, width: 76, height: bh, rx: 8, fill: col, stroke: '#FFFFFF', 'stroke-width': 2 }, g);
    T(g, 0, -bh - 12, frac, { size: 20, weight: 800, anchor: 'middle', fill: col });
    T(g, 0, 28, lbl, { size: 17, weight: 800, anchor: 'middle', fill: '#F8FAFC' });
    return g;
  });
  T(defPanel, 0, 176, 'After n half-lives:  Fraction remaining = (1/2)ⁿ', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // 3. SHOWPIECE: Animated Exponential Half-Life Decay Curve + Background Subtraction Line ('curve')
  const crvPanel = G(d.fg);
  E('rect', { x: -358, y: -234, width: 716, height: 468, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.sky, 'stroke-width': 4 }, crvPanel);
  T(crvPanel, 0, -192, 'EXPONENTIAL DECAY CURVE & BACKGROUND FLOOR', { size: 20.5, weight: 800, anchor: 'middle', fill: '#38BDF8' });

  // Axes: origin at (-250, 128), top y = -142 (1000 cpm -> height 270 px, 0.27 px per cpm), right x = 278 (18 h -> 528 px, 29.33 px/h)
  E('line', { x1: -250, y1: -152, x2: -250, y2: 128, stroke: '#CBD5E1', 'stroke-width': 3 }, crvPanel);
  E('line', { x1: -250, y1: 128, x2: 294, y2: 128, stroke: '#CBD5E1', 'stroke-width': 3 }, crvPanel);
  T(crvPanel, -264, -138, '1000', { size: 14, weight: 700, anchor: 'end', fill: '#94A3B8', font: FB });
  T(crvPanel, -264, -3, '500', { size: 14, weight: 700, anchor: 'end', fill: '#FFE45C', font: FB });
  T(crvPanel, -264, 65, '250', { size: 14, weight: 700, anchor: 'end', fill: '#56D69B', font: FB });
  T(crvPanel, -264, 132, '0', { size: 14, weight: 700, anchor: 'end', fill: '#94A3B8', font: FB });
  const yAxisLbl = T(crvPanel, -318, -12, 'Count rate', { size: 15, weight: 800, anchor: 'middle', fill: '#CBD5E1' });
  attr(yAxisLbl, 'transform', 'rotate(-90 -318 -12)');
  [0, 6, 12, 18].forEach((hr, i) => {
    const x = -250 + i * 176;
    E('line', { x1: x, y1: 128, x2: x, y2: 136, stroke: '#CBD5E1', 'stroke-width': 2.5 }, crvPanel);
    T(crvPanel, x, 156, `${hr} h`, { size: 15, weight: 800, anchor: 'middle', fill: '#E2E8F0' });
  });

  // Constant background floor dashed line (y = 108, labelled cleanly below so it never touches the blue curve)
  E('line', { x1: -250, y1: 108, x2: 288, y2: 108, stroke: '#FB7185', 'stroke-width': 3, 'stroke-dasharray': '8 6' }, crvPanel);
  T(crvPanel, 286, 123, 'Background floor (40/min)', { size: 13.5, weight: 800, anchor: 'end', fill: '#FDA4AF' });

  // Raw measured curve (stays above background floor!) + random scatter dots
  const rawCurve = E('path', {
    d: 'M-250,-152 C-170,-78 -118,-36 -74,-22 C-12,-2 48,44 102,52 C164,62 222,74 278,86',
    fill: 'none', stroke: '#FB7185', 'stroke-width': 3, opacity: 0.65, 'stroke-dasharray': '5 5',
  }, crvPanel);
  const rr = rng(36);
  for (let i = 0; i < 10; i++) {
    const hr = i * 2;
    const x = -250 + (hr / 18) * 528;
    const cVal = 1000 * Math.pow(0.5, hr / 6) + 75 + (rr() - 0.5) * 48;
    const y = clamp(128 - cVal * 0.268, -150, 104);
    E('circle', { cx: x, cy: y, r: 4.5, fill: '#FDA4AF', opacity: 0.85 }, crvPanel);
  }
  T(crvPanel, 130, 28, 'Raw measured (scatter)', { size: 14, weight: 700, fill: '#FDA4AF', font: FB });

  // Corrected smooth best-fit exponential curve (1000 -> 500 at 6h -> 250 at 12h -> 125 at 18h)
  const corrPts = [];
  for (let k = 0; k <= 36; k++) {
    const hr = k * 0.5;
    const x = -250 + (hr / 18) * 528;
    const cVal = 1000 * Math.pow(0.5, hr / 6);
    const y = 128 - cVal * 0.27;
    corrPts.push([x, y]);
  }
  const corrPath = E('path', {
    d: openPath(corrPts), fill: 'none', stroke: '#38BDF8', 'stroke-width': 4.5, pathLength: 1, 'stroke-dasharray': '1 1',
  }, crvPanel);

  // Two halving drop-line checks: 1000->500 (6h) and 500->250 (12h)
  const hl1 = G(crvPanel);
  E('line', { x1: -250, y1: -7, x2: -74, y2: -7, stroke: '#FFE45C', 'stroke-width': 2.5, 'stroke-dasharray': '5 4' }, hl1);
  E('line', { x1: -74, y1: -7, x2: -74, y2: 128, stroke: '#FFE45C', 'stroke-width': 2.5, 'stroke-dasharray': '5 4' }, hl1);
  E('circle', { cx: -74, cy: -7, r: 7, fill: '#FFE45C', stroke: '#0C1826', 'stroke-width': 2 }, hl1);
  T(hl1, -162, -16, '1000→500 (6 h)', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const hl2 = G(crvPanel);
  E('line', { x1: -250, y1: 60.5, x2: 102, y2: 60.5, stroke: '#56D69B', 'stroke-width': 2.5, 'stroke-dasharray': '5 4' }, hl2);
  E('line', { x1: 102, y1: 60.5, x2: 102, y2: 128, stroke: '#56D69B', 'stroke-width': 2.5, 'stroke-dasharray': '5 4' }, hl2);
  E('circle', { cx: 102, cy: 60.5, r: 7, fill: '#56D69B', stroke: '#0C1826', 'stroke-width': 2 }, hl2);
  T(hl2, 16, 51, '500→250 (+6 h)', { size: 14.5, weight: 800, anchor: 'middle', fill: '#56D69B' });

  const tHalfBadge = chip(crvPanel, 'CONFIRMED:  t½ = 6 HOURS  (SUBTRACT BG FIRST!)', { size: 17, fill: '#14532D', stroke: '#56D69B', sw: 2.5, color: '#FFFFFF' });
  tr(tHalfBadge, 0, 198);

  // 4. Subtract Background FIRST 4-Step Drill ('bgcalc')
  const bgSteps = sci11Steps(d.fg, 'MOCK FIX: 1,640/min · BG 40 · t½ = 5 min · 15 min', [
    ['1. Minus BG', '1,640 − 40 = **1,600/min** (NEVER halve 1,640!)'],
    ['2. Find n', '15 min ÷ 5 min = **3 half-lives**'],
    ['3. Halve 3×', '1,600 → 800 → 400 → **200/min** (source only)'],
    ['4. Add BG', '200 + 40 = **240/min** (ONLY for measured total!)'],
  ], { w: 728, stroke: SCI11.gold });

  // 5. Two Exam Traps Side-by-Side ('examples')
  const trapComp = sci11Compare(d.fg,
    {
      title: 'COUNT HALVINGS (NEVER RATE ÷ n!)',
      col: SCI11.sky,
      body: '**640 → 80 counts/min** in **30 min**:\n640 → 320 → 160 → 80 = **3 halvings**\n\n**t½ = 30 ÷ 3 = 10 minutes**\n(NEVER do 640 ÷ 3!)',
    },
    {
      title: 'DECAYED vs REMAINING',
      col: SCI11.gold,
      body: 'Start **80 g**; after **36 h**, **75 g decayed**:\nRemaining = **80 − 75 = 5 g**\n\n5 ÷ 80 = **1/16 = (1/2)⁴** → **4 half-lives**\n**t½ = 36 ÷ 4 = 9 hours!**',
    },
    { w: 728 }
  );

  // 6. Half-Life Timescales & Carbon-14 Dating ('dating')
  const datePanel = G(d.fg);
  E('rect', { x: -358, y: -214, width: 716, height: 428, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.violet, 'stroke-width': 4 }, datePanel);
  T(datePanel, 0, -168, 'HALF-LIFE TIMESCALES — MICROSECONDS TO BILLIONS OF YEARS', { size: 19, weight: 800, anchor: 'middle', fill: '#C4B5FD' });
  [
    [-226, '²¹²Po', '0.3 µs', 'Ultra-fast decay', '#FB7185'],
    [0, '¹⁴₆C', '~5,730 yr', 'Organic dating ≤ 50,000 yr', '#56D69B'],
    [226, '²³⁸₉₂U', '4.5 × 10⁹ yr', 'Geological rock dating', '#F5B731'],
  ].forEach(([cx, iso, hl, use, col]) => {
    E('rect', { x: cx - 106, y: -124, width: 212, height: 158, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.5 }, datePanel);
    T(datePanel, cx, -82, iso, { size: 30, weight: 800, anchor: 'middle', fill: col });
    T(datePanel, cx, -42, hl, { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(datePanel, cx, -4, use, { size: 15, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  });
  E('rect', { x: -328, y: 58, width: 656, height: 122, rx: 14, fill: 'rgba(52,211,153,0.12)', stroke: '#34D399', 'stroke-width': 2.5 }, datePanel);
  T(datePanel, 0, 94, 'CARBON-14 DATING WORKED CHECK:', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(datePanel, 0, 128, 'Living things absorb ¹⁴C → uptake stops at death → ¹⁴C decays', { size: 16.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });
  T(datePanel, 0, 160, '1/4 remaining = (1/2)² = 2 half-lives → 2 × 5,730 = 11,460 years!', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  d.shot(0, { set: 'room', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('defhl') - 0.05, { set: 'stage', cast: { joule: { x: 200, y: 470, s: 0.98, mood: 'happy' } } })
    .shot(at('curve') - 0.05, { set: 'stage', cast: { joule: { x: 200, y: 470, s: 0.98, mood: 'smug' } } })
    .shot(at('bgcalc') - 0.05, { conf: 'rohan', cast: { rohan: { x: 235, y: 455, s: 1.0, mood: 'smug' } } })
    .shot(at('examples') - 0.05, { set: 'room', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'deadpan' } } })
    .shot(at('dating') - 0.05, { set: 'stage', cast: { mole: { x: 200, y: 475, s: 0.98, mood: 'happy' } } });

  d.pop(bgPanel, at('bg') + 0.05, end('bg') + 0.2, 780, 375);
  d.pop(defPanel, at('defhl') + 0.05, end('defhl') + 0.2, 780, 375);
  d.pop(crvPanel, at('curve') + 0.05, end('curve') + 0.2, 780, 378);
  d.pop(bgSteps, at('bgcalc') + 0.05, end('bgcalc') + 0.2, 780, 376);
  d.pop(trapComp, at('examples') + 0.05, end('examples') + 0.2, 780, 375);
  d.pop(datePanel, at('dating') + 0.05, end('dating') + 0.3, 780, 375);

  return t => {
    d.upd(t);
    if (t >= at('bg') && t <= end('bg') + 0.3) {
      bgMeters.forEach((m, i) => {
        const p = P(t, at('bg') + 0.25 + i * 0.45, 0.7, easeOut);
        attr(m.bar, 'width', m.w * p);
      });
    }
    if (t >= at('defhl') && t <= end('defhl') + 0.3) {
      const f = clamp((t - at('defhl')) / Math.max(1, end('defhl') - at('defhl')));
      ladCols.forEach((col, i) => op(col, clamp((f * 7) - i)));
    }
    if (t >= at('curve') && t <= end('curve') + 0.3) {
      op(rawCurve, P(t, at('curve') + 0.15, 0.45, linear));
      const pDraw = P(t, mid('curve', 0.24), 1.6, easeOut);
      corrPath.setAttribute('stroke-dashoffset', (1 - pDraw).toFixed(4));
      op(hl1, P(t, mid('curve', 0.50), 0.35, pop));
      op(hl2, P(t, mid('curve', 0.68), 0.35, pop));
      op(tHalfBadge, P(t, mid('curve', 0.80), 0.35, pop));
    }
    if (t >= at('bgcalc') && t <= end('bgcalc') + 0.3) {
      const f = clamp((t - at('bgcalc')) / Math.max(1, end('bgcalc') - at('bgcalc')));
      bgSteps.step(1 + f * 4.4);
    }
  };
});
