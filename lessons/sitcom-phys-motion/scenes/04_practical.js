/* Scene 4: Measuring speed, acceleration & g. Hand Stopwatch vs Electronic Timing compare card,
   Bespoke Animated Light-Gate Trolley Ramp (u = L/t1, v = L/t2, a = (v-u)/T), Bespoke Ticker-Tape
   Timer Strips (50 dots/s = 0.02 s gap), Bespoke Electromagnet & Trapdoor g Rig + h vs t² graph,
   and 3.0 s Free-Fall Check (v = 30 m/s, h = 45 m, g = 10 m/s²). */
scene('practical', S => {
  const { at, end, mid } = S;
  const d = sci11Director(S);

  d.add('room', sci11Room(d.bg));
  d.add('stage', sci11StageBg(d.bg));
  d.who('rohan'); d.who('dr_patel'); d.who('mole'); d.who('joule');

  // 1. Hand stopwatch vs Electronic timing
  const cReact = sci11Compare(d.fg,
    { title: 'HAND STOPWATCH', col: SCI11.bad,
      body: 'Avg speed = **d ÷ t**\n• Human **reaction time ≈ 0.2 s**\n• Huge % error on short falls!' },
    { title: 'ELECTRONIC TIMING', col: SCI11.good,
      body: 'Light gates / trapdoor timer\n• **Zero reaction-time error**\n• **Repeat & average** readings!' },
    { w: 730 });

  // 2. Bespoke Animated Light-Gate Trolley Ramp
  const gGates = G(d.fg);
  E('rect', { x: -365, y: -225, width: 730, height: 450, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.gold, 'stroke-width': 4 }, gGates);
  T(gGates, 0, -182, 'LIGHT-GATE TROLLEY ACCELERATION PRACTICAL', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Sloping ramp
  E('polygon', { points: '-315,-45 295,62 295,78 -315,-29', fill: '#475569', stroke: '#94A3B8', 'stroke-width': 2.5 }, gGates);
  E('rect', { x: -315, y: -29, width: 32, height: 107, fill: '#334155', stroke: '#64748B', 'stroke-width': 2 }, gGates);
  // Two light gates along ramp: Gate 1 at x=-140, Gate 2 at x=135
  const drawGate = (gx, gy, label) => {
    const gg = G(gGates); tr(gg, gx, gy);
    E('path', { d: 'M-16,-78 L-16,12 M16,-78 L16,12 M-18,-78 L18,-78', fill: 'none', stroke: '#CBD5E1', 'stroke-width': 5, 'stroke-linecap': 'round' }, gg);
    const beam = E('line', { x1: 0, y1: -72, x2: 0, y2: 10, stroke: '#EF4444', 'stroke-width': 4, 'stroke-dasharray': '6 4' }, gg);
    T(gg, 0, -90, label, { size: 17, weight: 800, anchor: 'middle', fill: '#38BDF8' });
    return beam;
  };
  const beam1 = drawGate(-135, -14, 'GATE 1 (t₁)');
  const beam2 = drawGate(135, 34, 'GATE 2 (t₂)');
  // Animated trolley + interrupt card width L
  const trolG = G(gGates);
  E('rect', { x: -36, y: -32, width: 72, height: 24, rx: 6, fill: '#38BDF8', stroke: '#FFFFFF', 'stroke-width': 2.5 }, trolG);
  E('rect', { x: -16, y: -68, width: 32, height: 36, rx: 3, fill: '#FFE45C', stroke: '#B45309', 'stroke-width': 2.5 }, trolG);
  T(trolG, 0, -45, 'L', { size: 20, weight: 800, anchor: 'middle', fill: '#0F172A' });
  E('circle', { cx: -20, cy: -4, r: 9, fill: '#0F172A', stroke: '#CBD5E1', 'stroke-width': 2.5 }, trolG);
  E('circle', { cx: 20, cy: -4, r: 9, fill: '#0F172A', stroke: '#CBD5E1', 'stroke-width': 2.5 }, trolG);
  // Bottom equation pills
  const eqU = chip(gGates, 'u = L ÷ t₁', { size: 22, w: 195, fill: '#0C4A6E', stroke: '#38BDF8', sw: 2.5, color: '#FFFFFF' }); tr(eqU, -225, 130);
  const eqV = chip(gGates, 'v = L ÷ t₂', { size: 22, w: 195, fill: '#14532D', stroke: '#56D69B', sw: 2.5, color: '#FFFFFF' }); tr(eqV, 0, 130);
  const eqA = chip(gGates, 'a = (v − u) ÷ T', { size: 22, w: 220, fill: '#451A03', stroke: '#F5B731', sw: 2.5, color: '#FFE45C' }); tr(eqA, 228, 130);
  T(gGates, 0, 186, 'Measure card width **L** with ruler · Data logger times **t₁, t₂, T**', { size: 19, weight: 700, anchor: 'middle', fill: '#E2E8F0', boldFill: '#FFE45C', font: FB });

  // 3. Bespoke Ticker-Tape Timer Strips (50 dots/s = 0.02 s)
  const gTick = G(d.fg);
  E('rect', { x: -360, y: -220, width: 720, height: 440, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.violet, 'stroke-width': 4 }, gTick);
  T(gTick, 0, -176, 'TICKER-TAPE TIMER: 50 DOTS/s (0.02 s GAP)', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const strips = [
    { lbl: 'CONSTANT SPEED', col: '#56D69B', cy: -96, xs: [-285, -220, -155, -90, -25, 40, 105] },
    { lbl: 'ACCELERATING', col: '#38BDF8', cy: -4, xs: [-285, -264, -234, -192, -135, -60, 35, 148] },
    { lbl: 'DECELERATING', col: '#F06A8A', cy: 88, xs: [-285, -180, -90, -16, 42, 86, 118, 140] },
  ];
  const stripDots = [];
  strips.forEach(({ lbl, col, cy, xs }) => {
    E('rect', { x: -325, y: cy - 26, width: 495, height: 52, rx: 8, fill: '#F8FAFC', stroke: col, 'stroke-width': 3 }, gTick);
    T(gTick, 255, cy + 7, lbl, { size: 18, weight: 800, anchor: 'middle', fill: col });
    const ds = xs.map(x => E('circle', { cx: x, cy, r: 6.5, fill: '#0F172A' }, gTick));
    stripDots.push(ds);
  });
  T(gTick, 0, 168, '1 space = **1 ÷ 50 = 0.02 s**   ·   5-space (**0.1 s**) strips → speed–time chart!', { size: 19, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });

  // 4. Bespoke Electromagnet & Trapdoor g Rig + h vs t² Graph
  const gRig = G(d.fg);
  E('rect', { x: -365, y: -228, width: 730, height: 456, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.accent, 'stroke-width': 4 }, gRig);
  T(gRig, 0, -184, 'MEASURING g: ELECTROMAGNET & TRAPDOOR RIG', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Left chamber: Drop rig
  E('rect', { x: -340, y: -152, width: 310, height: 300, rx: 16, fill: 'rgba(255,255,255,0.05)', stroke: '#38BDF8', 'stroke-width': 2.5 }, gRig);
  // Electromagnet at top
  E('rect', { x: -245, y: -134, width: 90, height: 34, rx: 6, fill: '#B45309', stroke: '#FFE45C', 'stroke-width': 2.5 }, gRig);
  T(gRig, -200, -112, 'MAGNET', { size: 14, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  // Vertical height arrow h
  E('line', { x1: -285, y1: -95, x2: -285, y2: 88, stroke: '#FFE45C', 'stroke-width': 3 }, gRig);
  T(gRig, -306, 0, 'h', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Dropping steel ball
  const steelBall = E('circle', { cx: -200, cy: -84, r: 14, fill: ball('#E2E8F0', '#64748B'), stroke: '#FFFFFF', 'stroke-width': 2 }, gRig);
  // Trapdoor switch at bottom
  const trapDoor = E('line', { x1: -240, y1: 92, x2: -156, y2: 92, stroke: '#56D69B', 'stroke-width': 8, 'stroke-linecap': 'round' }, gRig);
  T(gRig, -195, 134, 'Trapdoor timer (t)', { size: 17, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(gRig, -102, -16, 'u = 0\n\nh = ½gt²', { size: 18, weight: 800, anchor: 'middle', fill: '#38BDF8', lh: 22 });
  // Right chamber: h vs t² straight-line graph
  E('rect', { x: -10, y: -152, width: 350, height: 300, rx: 16, fill: 'rgba(255,255,255,0.05)', stroke: '#56D69B', 'stroke-width': 2.5 }, gRig);
  T(gRig, 165, -120, 'PLOT h AGAINST t²', { size: 20, weight: 800, anchor: 'middle', fill: '#56D69B' });
  E('line', { x1: 45, y1: 86, x2: 310, y2: 86, stroke: '#CBD5E1', 'stroke-width': 3 }, gRig);
  E('line', { x1: 45, y1: 86, x2: 45, y2: -92, stroke: '#CBD5E1', 'stroke-width': 3 }, gRig);
  const gLine = E('line', { x1: 45, y1: 86, x2: 290, y2: -76, stroke: '#FFE45C', 'stroke-width': 5, 'stroke-linecap': 'round' }, gRig);
  T(gRig, 178, 118, 't² (s²)', { size: 18, weight: 700, anchor: 'middle', fill: '#CBD5E1' });
  T(gRig, 24, -4, 'h', { size: 20, weight: 800, anchor: 'middle', fill: '#CBD5E1' });
  T(gRig, 145, -52, 'gradient = ½g', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(gRig, 224, 52, 'g = 2 × gradient', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B' });
  // Bottom formula pill
  const gPill = chip(gRig, 'g = 2h ÷ t²   ≈   10 m/s²', { size: 23, fill: '#14532D', stroke: '#56D69B', sw: 3, color: '#FFE45C' });
  tr(gPill, 0, 184);

  // 5. 3.0 s Free-fall drop verification steps
  const sDrop = sci11Steps(d.fg, '3.0-SECOND FREE-FALL CHECK (g = 10 m/s²)', [
    ['SPEED', 'v = u + gt = 0 + 10 × 3.0 = **30 m/s**'],
    ['HEIGHT', 'h = ½gt² = ½ × 10 × 3.0² = 5 × 9 = **45 m**'],
    ['VERIFY g', 'g = 2h ÷ t² = (2 × 45) ÷ 9 = **10 m/s²** ✓'],
  ], { w: 720, stroke: SCI11.gold });

  d.shot(0, { set: 'room', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'deadpan' } } })
    .shot(at('gates') - 0.05, { set: 'stage', cast: { joule: { x: 200, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('ticker') - 0.05, { set: 'stage', cast: { mole: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('grig') - 0.05, { set: 'stage', cast: { joule: { x: 200, y: 475, s: 0.96, mood: 'smug' } } })
    .shot(at('drop') - 0.05, { set: 'room', cast: { rohan: { x: 205, y: 495, s: 0.95, mood: 'happy' } } });

  d.pop(cReact, at('react') + 0.06, end('react') + 0.2, 780, 385);
  d.pop(gGates, at('gates') + 0.05, end('gates') + 0.2, 785, 385);
  d.pop(gTick, at('ticker') + 0.05, end('ticker') + 0.2, 780, 385);
  d.pop(gRig, at('grig') + 0.05, end('grig') + 0.2, 785, 385);
  d.pop(sDrop, at('drop') + 0.05, end('drop') + 0.3, 780, 380);

  return t => {
    d.upd(t);
    if (t >= at('gates') && t <= end('gates') + 0.3) {
      const cyc = ((t - at('gates')) * 0.32) % 1;
      const frac = cyc * cyc; // accelerating down ramp!
      const tx = lerp(-270, 250, frac);
      const ty = lerp(-37, 54, frac);
      tr(trolG, tx, ty, 1, 10);
      attr(beam1, 'stroke', Math.abs(tx - (-135)) < 26 ? '#56D69B' : '#EF4444');
      attr(beam2, 'stroke', Math.abs(tx - 135) < 26 ? '#56D69B' : '#EF4444');
    }
    if (t >= at('ticker') && t <= end('ticker') + 0.3) {
      const f = clamp((t - at('ticker')) / Math.max(0.1, end('ticker') - at('ticker')));
      stripDots.forEach((ds, si) => {
        const show = clamp(f * 3.2 - si * 0.65);
        ds.forEach((dot, di) => op(dot, clamp(show * ds.length - di)));
      });
    }
    if (t >= at('grig') && t <= end('grig') + 0.3) {
      const cyc = ((t - at('grig')) * 0.45) % 1;
      const fall = clamp(cyc / 0.72);
      const by = lerp(-84, 76, fall * fall);
      attr(steelBall, 'cy', by);
      const hit = cyc > 0.7;
      trapDoor.setAttribute('transform', hit ? 'rotate(24 -240 92)' : '');
      const lp = P(t, mid('grig', 0.35), 0.7, easeOut);
      attr(gLine, 'x2', lerp(45, 290, lp));
      attr(gLine, 'y2', lerp(86, -76, lp));
    }
    if (t >= at('drop') && t <= end('drop') + 0.3) {
      const f = clamp((t - at('drop')) / Math.max(0.1, end('drop') - at('drop')));
      sDrop.step(1 + f * 2.8);
    }
  };
});
