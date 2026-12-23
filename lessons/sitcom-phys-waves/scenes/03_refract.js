/* Scene 3: Refraction, Snell's law & glass practical.
   1 & 2. Bespoke Animated Glass Block Snell's Law Ray Bender (Air n=1.0 -> Glass n=1.5 -> Air)
          with live compressed wave crests inside glass + steady frequency clock, stamping
          MEASURE FROM THE NORMAL · FREQUENCY UNCHANGED!
   3. Snell's Law n = sin i / sin r & n = c / v card (v = 2.0 × 10^8 m/s in glass).
   4. Worked Snell's Law steps (i = 40 deg, r = 25 deg -> n = 0.6428 / 0.4226 = 1.52, DEGREES!).
   5. Bespoke Animated Apparent Depth Pool Diagram (coin appears shallower!).
   6. Bespoke Rectangular Glass Block Required Practical Diagram (narrow ray, sharp X crosses, normal).
   7. Bespoke Animated sin i vs sin r Straight-Line Graph (gradient = n). */
scene('refract', S => {
  const { at, end, mid } = S;
  const d = sci11Director(S);

  d.add('stage', sci11StageBg(d.bg));
  d.add('room', sci11Room(d.bg));
  d.who('rohan'); d.who('dr_patel'); d.who('mole'); d.who('joule');

  // 1 & 2. Bespoke Glass Block Snell's Law Ray Bender (bend + freq)
  const gGlass = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.accent, 'stroke-width': 4 }, gGlass);
  T(gGlass, 0, -182, 'GLASS BLOCK RAY BENDER · REFRACTION & CONSTANT f', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Air top/bottom labels (placed right-side and bottom-left so zero ray collision!)
  T(gGlass, 320, -126, 'Air (n = 1.0 · faster)', { size: 17, weight: 800, anchor: 'end', fill: '#94A3B8', font: FB });
  // Rectangular Glass Block shifted left (x = -295..140, y = -80..65) leaving right space wide open
  E('rect', { x: -295, y: -80, width: 435, height: 145, rx: 8, fill: 'rgba(56,189,248,0.20)', stroke: '#38BDF8', 'stroke-width': 3.5 }, gGlass);
  T(gGlass, 126, -52, 'Glass (n = 1.5 · slower)', { size: 16, weight: 800, anchor: 'end', fill: '#7DD3FC', font: FB });
  T(gGlass, -320, 114, 'Air (n = 1.0 · speeds up)', { size: 17, weight: 800, fill: '#94A3B8', font: FB });

  // Normal 1 at entry (-135, -80)
  E('line', { x1: -135, y1: -152, x2: -135, y2: 18, stroke: '#FFE45C', 'stroke-width': 2.5, 'stroke-dasharray': '7 5' }, gGlass);
  T(gGlass, -124, -138, 'Normal', { size: 15, weight: 800, fill: '#FFE45C' });
  // Normal 2 at exit (-60, 65)
  E('line', { x1: -60, y1: -10, x2: -60, y2: 140, stroke: '#FFE45C', 'stroke-width': 2.5, 'stroke-dasharray': '7 5' }, gGlass);

  // Incident ray (-255, -148) -> (-135, -80)
  // Inside glass: (-135, -80) -> (-60, 65)
  // Emergent ray: (-60, 65) -> (60, 133)
  const rIn = arrow(gGlass, -255, -148, -135, -80, { color: '#FFE45C', width: 5, head: 15 });
  const rMid = arrow(gGlass, -135, -80, -60, 65, { color: '#56D69B', width: 5, head: 15 });
  const rOut = arrow(gGlass, -60, 65, 60, 133, { color: '#FFE45C', width: 5, head: 15 });

  // Angle labels i and r
  T(gGlass, -162, -104, 'i', { size: 22, weight: 800, anchor: 'end', fill: '#FFE45C' });
  T(gGlass, -112, -22, 'r < i', { size: 19, weight: 800, fill: '#56D69B' });
  T(gGlass, 76, 130, 'bends away', { size: 16, weight: 700, fill: '#FFE45C', font: FB });

  // Animated wave crests travelling along rays (widely spaced in air, compressed in glass!)
  const airTicks = [];
  for (let k = 0; k < 5; k++) airTicks.push(E('circle', { r: 5.5, fill: '#FFFFFF', stroke: '#F59E0B', 'stroke-width': 2 }, gGlass));
  const glassTicks = [];
  for (let k = 0; k < 7; k++) glassTicks.push(E('circle', { r: 5.5, fill: '#56D69B', stroke: '#0F172A', 'stroke-width': 1.5 }, gGlass));

  // Frequency constant panel (reveals on freq line) — crisp 2-line card on open right side!
  const freqBanner = chip(gGlass, 'MEASURE FROM THE NORMAL · FREQUENCY UNCHANGED!', { size: 19, w: 640, fill: '#7F1D1D', stroke: '#FFE45C', sw: 3, color: '#FFE45C' });
  tr(freqBanner, 0, 178);
  const lamBox = G(gGlass);
  E('rect', { x: -120, y: -42, width: 240, height: 84, rx: 14, fill: '#14532D', stroke: '#56D69B', 'stroke-width': 2.5 }, lamBox);
  T(lamBox, 0, -10, '600 nm → 400 nm', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(lamBox, 0, 22, 'Same f · Still RED!', { size: 18, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  tr(lamBox, 212, 18);

  // 3. Snell's Law card (snell)
  const cSnell = sci11Card(d.fg,
    "**SNELL'S LAW & REFRACTIVE INDEX (n)**\n• **n = sin i ÷ sin r**  (i in air, r in glass — **NO unit**, NEVER invert!)\n• Also **n = c ÷ v**  (**c = 3.0 × 10⁸ m/s** in vacuum)\n• In glass (**n = 1.5**): **v = 3.0 × 10⁸ ÷ 1.5 = 2.0 × 10⁸ m/s**!",
    { w: 720, size: 24, tab: 'n = sin i ÷ sin r', tabCol: '#B45309', stroke: SCI11.gold, boldFill: '#FFE45C' });

  // 4. Worked Snell's Law Steps (worked)
  const sSnell = sci11Steps(d.fg, "WORKED SNELL'S LAW CALCULATION", [
    ['GIVEN', 'Air to glass: i = **40°**,  r = **25°**'],
    ['MODE ✓', 'Check calculator is in **DEGREES** (not rad!)'],
    ['SINE', 'sin 40° = **0.6428**  ·  sin 25° = **0.4226**'],
    ['ANSWER', 'n = 0.6428 ÷ 0.4226 = **1.52** (no unit!)'],
  ], { w: 730, stroke: SCI11.sky });

  // 5. Apparent Depth Pool Diagram (depth)
  const gDepth = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.sky, 'stroke-width': 4 }, gDepth);
  T(gDepth, 0, -170, 'APPARENT DEPTH — WHY POOLS LOOK SHALLOWER', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Water region
  E('rect', { x: -320, y: -35, width: 640, height: 175, rx: 10, fill: 'rgba(14,165,233,0.24)', stroke: '#38BDF8', 'stroke-width': 2.5 }, gDepth);
  T(gDepth, -295, -52, 'Air (faster)', { size: 17, weight: 800, fill: '#94A3B8', font: FB });
  T(gDepth, 298, 122, 'Water (denser, n ≈ 1.33)', { size: 17, weight: 800, anchor: 'end', fill: '#7DD3FC', font: FB });
  // Normal at surface (0, -35)
  E('line', { x1: 0, y1: -135, x2: 0, y2: 120, stroke: '#FFE45C', 'stroke-width': 2.5, 'stroke-dasharray': '6 5' }, gDepth);
  // Real coin at (-85, 118)
  E('ellipse', { cx: -85, cy: 118, rx: 26, ry: 9, fill: '#F59E0B', stroke: '#FFE45C', 'stroke-width': 2.5 }, gDepth);
  T(gDepth, -125, 118, 'Real coin', { size: 17, weight: 800, anchor: 'end', fill: '#FFE45C' });
  // Real ray: (-85, 118) -> (0, -35) -> bends AWAY from normal to (145, -122)
  const dRay1 = arrow(gDepth, -85, 112, 0, -35, { color: '#38BDF8', width: 4.5, head: 14 });
  const dRay2 = arrow(gDepth, 0, -35, 145, -122, { color: '#56D69B', width: 4.5, head: 14 });
  // Dashed backward trace from (0, -35) along slope (-122 - (-35))/145 = -87/145 = -0.6 -> at x = -85, y = -35 + 51 = 16!
  const dBack = E('line', { x1: 0, y1: -35, x2: -85, y2: 16, stroke: '#F06A8A', 'stroke-width': 3.5, 'stroke-dasharray': '8 6' }, gDepth);
  const appCoin = G(gDepth);
  E('ellipse', { cx: -85, cy: 16, rx: 26, ry: 9, fill: 'rgba(240,106,138,0.45)', stroke: '#F06A8A', 'stroke-width': 2.5, 'stroke-dasharray': '5 3' }, appCoin);
  T(appCoin, -125, 22, 'Apparent coin\n(SHALLOWER!)', { size: 17, weight: 800, anchor: 'end', fill: '#F06A8A', lh: 21 });
  // Eye at (175, -128)
  E('ellipse', { cx: 180, cy: -125, rx: 20, ry: 11, fill: '#F8FAFC', stroke: '#0F172A', 'stroke-width': 2.5 }, gDepth);
  E('circle', { cx: 174, cy: -125, r: 5.5, fill: '#0284C7' }, gDepth);
  T(gDepth, 212, -120, 'Eye', { size: 17, weight: 800, fill: '#E2E8F0' });
  T(gDepth, 0, 178, 'Light bends **away from normal** leaving water → brain traces straight back!', { size: 19, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#56D69B', font: FB });

  // 6. Required Practical Glass Block Diagram (prac)
  const gPrac = G(d.fg);
  E('rect', { x: -355, y: -220, width: 710, height: 440, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.gold, 'stroke-width': 4 }, gPrac);
  T(gPrac, 0, -176, 'EDEXCEL REQUIRED PRACTICAL · GLASS BLOCK', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Paper sheet
  E('rect', { x: -320, y: -140, width: 350, height: 265, rx: 10, fill: '#F8FAFC', stroke: '#94A3B8', 'stroke-width': 3 }, gPrac);
  // Glass block outline on paper
  E('rect', { x: -245, y: -56, width: 200, height: 100, fill: 'rgba(56,189,248,0.28)', stroke: '#0284C7', 'stroke-width': 3 }, gPrac);
  // Ray box on top-left
  E('rect', { x: -310, y: -126, width: 52, height: 28, rx: 4, fill: '#1E293B', stroke: '#F59E0B', 'stroke-width': 2.5 }, gPrac);
  // Thin laser path + X crosses
  E('line', { x1: -258, y1: -112, x2: -175, y2: -56, stroke: '#EF4444', 'stroke-width': 3 }, gPrac);
  E('line', { x1: -175, y1: -56, x2: -135, y2: 44, stroke: '#EF4444', 'stroke-width': 3 }, gPrac);
  E('line', { x1: -135, y1: 44, x2: -52, y2: 100, stroke: '#EF4444', 'stroke-width': 3 }, gPrac);
  E('line', { x1: -175, y1: -112, x2: -175, y2: 12, stroke: '#0F172A', 'stroke-width': 2, 'stroke-dasharray': '5 4' }, gPrac);
  [[-240, -100], [-200, -73], [-102, 66], [-66, 91]].forEach(([px, py]) => {
    T(gPrac, px, py + 6, '×', { size: 20, weight: 800, anchor: 'middle', fill: '#0F172A' });
  });
  // Right checklist
  const pracPts = [
    '1. Trace block **outline**',
    '2. **Narrow** ray-box beam',
    '3. Sharp **× crosses** far apart',
    '4. Remove block & **join dots**',
    '5. Draw **normal**, read **i & r**',
    '6. Avoid **parallax** (eye above)',
  ];
  pracPts.forEach((txt, i) => {
    T(gPrac, 52, -110 + i * 40, txt, { size: 19, weight: 700, fill: '#F8FAFC', boldFill: '#56D69B', font: FB });
  });
  T(gPrac, 0, 174, 'Precision: thin single slit + sharp pencil + eye in line with the pins!', { size: 19, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });

  // 7. Animated sin i vs sin r Straight-Line Graph (graph)
  const gGraph = G(d.fg);
  E('rect', { x: -355, y: -220, width: 710, height: 440, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.emerald, 'stroke-width': 4 }, gGraph);
  T(gGraph, 0, -176, 'PLOT sin i AGAINST sin r  →  GRADIENT = n', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Axes origin at (-250, 120), x up to 80, y up to -125
  E('line', { x1: -250, y1: 120, x2: 75, y2: 120, stroke: '#CBD5E1', 'stroke-width': 4 }, gGraph);
  E('line', { x1: -250, y1: 120, x2: -250, y2: -130, stroke: '#CBD5E1', 'stroke-width': 4 }, gGraph);
  T(gGraph, -262, -138, 'sin i', { size: 20, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(gGraph, 75, 152, 'sin r', { size: 20, weight: 800, anchor: 'end', fill: '#56D69B' });
  T(gGraph, -262, 138, '0', { size: 18, weight: 700, anchor: 'end', fill: '#94A3B8' });
  // Best-fit line from (-250, 120) to (35, -108) -> gradient 1.52 visually
  const bfLine = E('line', { x1: -250, y1: 120, x2: -250, y2: 120, stroke: '#FFE45C', 'stroke-width': 5, 'stroke-linecap': 'round' }, gGraph);
  // 5 plotted X points (20, 30, 40, 50, 60 deg)
  const pts = [0.22, 0.38, 0.56, 0.74, 0.92].map(f => {
    const px = lerp(-250, 35, f), py = lerp(120, -108, f);
    const dot = E('circle', { cx: px, cy: py, r: 7, fill: '#56D69B', stroke: '#0F172A', 'stroke-width': 2 }, gGraph);
    return dot;
  });
  // Right callout box
  const grCard = sci11Card(gGraph,
    '**5+ ANGLES (20° to 60°)**\n• Straight line through **(0, 0)** confirms **Snell\'s law**\n• **Gradient = Δ(sin i) ÷ Δ(sin r) = n**\n• Averages out random protractor error!',
    { w: 280, size: 19, stroke: SCI11.gold, boldFill: '#56D69B' });
  tr(grCard, 196, -10);

  d.shot(0, { set: 'stage', cast: { joule: { x: 205, y: 475, s: 0.98, mood: 'happy' } } })
    .shot(at('freq') - 0.05, { set: 'room', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'deadpan' } } })
    .shot(at('snell') - 0.05, { set: 'stage', cast: { joule: { x: 205, y: 475, s: 0.98, mood: 'smug' } } })
    .shot(at('worked') - 0.05, { set: 'stage', cast: { rohan: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('depth') - 0.05, { set: 'room', cast: { mole: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('prac') - 0.05, { set: 'room', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('graph') - 0.05, { conf: 'dr_patel', cast: { dr_patel: { x: 235, y: 445, s: 1.0, mood: 'happy' } } });

  d.pop(gGlass, at('bend') + 0.05, end('freq') + 0.2, 780, 385);
  d.pop(cSnell, at('snell') + 0.06, end('snell') + 0.2, 780, 375);
  d.pop(sSnell, at('worked') + 0.05, end('worked') + 0.2, 780, 385);
  d.pop(gDepth, at('depth') + 0.05, end('depth') + 0.2, 780, 385);
  d.pop(gPrac, at('prac') + 0.05, end('prac') + 0.2, 780, 385);
  d.pop(gGraph, at('graph') + 0.05, end('graph') + 0.3, 785, 385);

  return t => {
    d.upd(t);
    if (t >= at('bend') && t <= end('freq') + 0.3) {
      rIn.set(P(t, at('bend') + 0.1, 0.5, easeOut));
      rMid.set(P(t, mid('bend', 0.35), 0.5, easeOut));
      rOut.set(P(t, mid('bend', 0.65), 0.5, easeOut));
      // Wave crests moving along incident (faster) and inside glass (slower, tighter spacing!)
      airTicks.forEach((dot, i) => {
        const u = ((t * 0.75) + i / airTicks.length) % 1;
        attr(dot, 'cx', lerp(-255, -135, u));
        attr(dot, 'cy', lerp(-148, -80, u));
      });
      glassTicks.forEach((dot, i) => {
        const u = ((t * 0.5) + i / glassTicks.length) % 1;
        attr(dot, 'cx', lerp(-135, -60, u));
        attr(dot, 'cy', lerp(-80, 65, u));
      });
      const inFreq = t >= at('freq');
      op(freqBanner, inFreq ? P(t, at('freq') + 0.08, 0.35, pop) : 0);
      op(lamBox, inFreq ? P(t, mid('freq', 0.4), 0.35, pop) : 0);
    }
    if (t >= at('worked') && t <= end('worked') + 0.3) {
      const f = clamp((t - at('worked')) / Math.max(0.1, end('worked') - at('worked')));
      sSnell.step(1 + f * 3.6);
    }
    if (t >= at('depth') && t <= end('depth') + 0.3) {
      dRay1.set(P(t, at('depth') + 0.1, 0.55, easeOut));
      dRay2.set(P(t, mid('depth', 0.32), 0.55, easeOut));
      op(dBack, P(t, mid('depth', 0.52), 0.4, linear));
      op(appCoin, P(t, mid('depth', 0.65), 0.35, pop));
    }
    if (t >= at('graph') && t <= end('graph') + 0.3) {
      const p = P(t, at('graph') + 0.25, 1.3, easeOut);
      attr(bfLine, 'x2', lerp(-250, 35, p));
      attr(bfLine, 'y2', lerp(120, -108, p));
      pts.forEach((dot, i) => op(dot, P(t, at('graph') + 0.15 + i * 0.22, 0.25, pop)));
    }
  };
});
