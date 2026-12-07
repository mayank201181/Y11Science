/* Scene 2: Reflection & plane mirror images.
   1. Animated Normal Line + Law of Reflection (i = r) Protractor stamping MEASURE FROM THE NORMAL!
   2. 35° Surface Trap -> 90° - 35° = 55° live angle arc calculation.
   3. Plane Mirror 5-Property Card (Virtual, Upright, Same Size, Laterally Inverted, Equal Distance d).
   4. Animated 2-Ray Plane Mirror Virtual Image Construction (solid reflected rays + dashed extensions).
   5. Real vs Virtual compare card. */
scene('reflect', S => {
  const { at, end, mid } = S;
  const d = sci11Director(S);

  d.add('stage', sci11StageBg(d.bg));
  d.add('room', sci11Room(d.bg));
  d.who('rohan'); d.who('dr_patel'); d.who('joule');

  // 1 & 2. Animated Normal + Law of Reflection + 90 - 35 = 55° Trap Panel (normal + law)
  const gNorm = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.gold, 'stroke-width': 4 }, gNorm);
  T(gNorm, 0, -182, 'LAW OF REFLECTION:  i = r  (FROM THE NORMAL!)', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Horizontal mirror at y = 32 with back hatching
  E('line', { x1: -290, y1: 32, x2: 290, y2: 32, stroke: '#CBD5E1', 'stroke-width': 7, 'stroke-linecap': 'round' }, gNorm);
  for (let hx = -270; hx <= 270; hx += 24) {
    E('line', { x1: hx, y1: 35, x2: hx - 12, y2: 51, stroke: '#64748B', 'stroke-width': 2.5 }, gNorm);
  }
  T(gNorm, 265, 68, 'Plane Mirror', { size: 17, weight: 700, anchor: 'end', fill: '#94A3B8', font: FB });

  // 90 deg dashed Normal at x = 0, y = -146 to 32
  E('line', { x1: 0, y1: -146, x2: 0, y2: 32, stroke: '#FFE45C', 'stroke-width': 3.5, 'stroke-dasharray': '9 6' }, gNorm);
  E('rect', { x: 0, y: 14, width: 18, height: 18, fill: 'none', stroke: '#FFE45C', 'stroke-width': 2.5 }, gNorm);
  T(gNorm, 12, -134, 'NORMAL (90°)', { size: 18, weight: 800, fill: '#FFE45C' });

  // Incident & reflected rays (55 deg from normal -> 35 deg from surface)
  const incRay = arrow(gNorm, -172, -88, 0, 32, { color: '#38BDF8', width: 5.5, head: 16 });
  const refRay = arrow(gNorm, 0, 32, 172, -88, { color: '#56D69B', width: 5.5, head: 16 });
  T(gNorm, -210, -100, 'Incident ray', { size: 18, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(gNorm, 210, -100, 'Reflected ray', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B' });

  // Good angle arcs i and r from the normal (radius 64)
  E('path', { d: 'M0,-32 A64,64 0 0,0 -52.4,-4.7', fill: 'none', stroke: '#38BDF8', 'stroke-width': 4 }, gNorm);
  E('path', { d: 'M0,-32 A64,64 0 0,1 52.4,-4.7', fill: 'none', stroke: '#56D69B', 'stroke-width': 4 }, gNorm);
  const lblI = T(gNorm, -38, -45, 'i = 55°', { size: 20, weight: 800, anchor: 'end', fill: '#38BDF8' });
  const lblR = T(gNorm, 38, -45, 'r = 55°', { size: 20, weight: 800, anchor: 'start', fill: '#56D69B' });

  // Trap surface angle (35 deg) shown on left with red cross
  const trapG = G(gNorm);
  E('path', { d: 'M-82,32 A82,82 0 0,1 -67.2,-15', fill: 'none', stroke: '#FF6B6B', 'stroke-width': 3.5, 'stroke-dasharray': '5 4' }, trapG);
  T(trapG, -148, 13, '35° to surface ✗', { size: 18, weight: 800, anchor: 'end', fill: '#FF6B6B' });

  // Worked box at bottom of gNorm
  const calcChip = chip(gNorm, '90° − 35° = 55°   →   i = 55°  &  r = 55°!', { size: 21, w: 540, fill: '#14532D', stroke: '#56D69B', sw: 3, color: '#FFE45C' });
  tr(calcChip, 0, 174);

  const normStamp = sci11Stamp(d.fg, 'MEASURE FROM THE NORMAL!', '#EF4444');

  // 3. Plane Mirror Image 5 Properties (mirror)
  const sMirror = sci11Steps(d.fg, 'PLANE MIRROR IMAGE — FIVE MARK-SCHEME TICKS', [
    ['VIRTUAL', 'No real light behind mirror; cannot hit a screen'],
    ['UPRIGHT', 'Right way up (not inverted top-to-bottom)'],
    ['SAME SIZE', 'Exact same height as the real object'],
    ['LATERAL', 'Left & right swapped (right hand → left hand)'],
    ['EQUAL d', 'Same distance behind mirror as object in front'],
  ], { w: 730, stroke: SCI11.sky });

  // 4. Animated 2-Ray Plane Mirror Virtual Image Construction (raycon)
  const gRay = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.accent, 'stroke-width': 4 }, gRay);
  T(gRay, 0, -182, 'PLANE MIRROR RAY CONSTRUCTION (EQUAL DISTANCE d)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Vertical mirror at x = 20
  E('line', { x1: 20, y1: -135, x2: 20, y2: 120, stroke: '#CBD5E1', 'stroke-width': 6 }, gRay);
  for (let hy = -125; hy <= 110; hy += 22) {
    E('line', { x1: 22, y1: hy, x2: 36, y2: hy - 12, stroke: '#64748B', 'stroke-width': 2.5 }, gRay);
  }
  T(gRay, 20, -146, 'Mirror', { size: 17, weight: 800, anchor: 'middle', fill: '#94A3B8' });

  // Real Object at x = -180 (distance d = 200 to mirror at x=20)
  E('line', { x1: -180, y1: 65, x2: -180, y2: -55, stroke: '#56D69B', 'stroke-width': 6, 'stroke-linecap': 'round' }, gRay);
  E('polygon', { points: '-180,-68 -191,-46 -169,-46', fill: '#56D69B' }, gRay);
  T(gRay, -180, -82, 'OBJECT', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B' });

  // Virtual Image at x = +220 (same distance d = 200 behind mirror!)
  const vImg = G(gRay);
  E('line', { x1: 220, y1: 65, x2: 220, y2: -55, stroke: '#F06A8A', 'stroke-width': 5, 'stroke-dasharray': '8 6', 'stroke-linecap': 'round' }, vImg);
  E('polygon', { points: '220,-68 209,-46 231,-46', fill: '#F06A8A' }, vImg);
  T(vImg, 220, -82, 'VIRTUAL IMAGE', { size: 18, weight: 800, anchor: 'middle', fill: '#F06A8A' });

  // Equal distance d braces at y = 96
  E('line', { x1: -180, y1: 96, x2: 20, y2: 96, stroke: '#FFE45C', 'stroke-width': 2.5, 'stroke-dasharray': '4 4' }, gRay);
  E('line', { x1: 20, y1: 96, x2: 220, y2: 96, stroke: '#FFE45C', 'stroke-width': 2.5, 'stroke-dasharray': '4 4' }, gRay);
  T(gRay, -80, 118, 'd', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(gRay, 120, 118, 'd', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Ray 1: Object top (-180,-60) -> Mirror (20,-40) -> Reflected to Eye (-120,-26) — exact reflection!
  // Let's check geometry: from (-180,-60) to (20,-40) has slope +20/200 = +0.1.
  // Reflected ray from (20,-40) has slope -0.1 -> at x = -140, y = -40 - (-0.1)*(-160) wait: going left dx=-160, dy=+16 -> (-140, -24)?
  // Check virtual image top (220,-60): line from (220,-60) through (20,-40) has slope (-40 - (-60))/(20-220) = 20/-200 = -0.1!
  // Continuing left to x = -120 (dx = -140 from mirror): y = -40 + (-0.1)*(-140) = -40 + 14 = -26! EXACT!
  // Ray 2: Object top (-180,-60) -> Mirror (20, 15) has slope +75/200 = +0.375.
  // Line from (220,-60) through (20, 15) has slope 75/-200 = -0.375!
  // Continuing left to x = -120 (dx = -140 from mirror): y = 15 + (-0.375)*(-140) = 15 + 52.5 = 67.5! EXACT!
  const r1In = arrow(gRay, -180, -60, 20, -40, { color: '#FFE45C', width: 4, head: 13 });
  const r1Out = arrow(gRay, 20, -40, -120, -26, { color: '#FFE45C', width: 4, head: 13 });
  const r2In = arrow(gRay, -180, -60, 20, 15, { color: '#38BDF8', width: 4, head: 13 });
  const r2Out = arrow(gRay, 20, 15, -120, 67.5, { color: '#38BDF8', width: 4, head: 13 });

  // Dashed virtual extensions behind mirror to (220, -60)
  const dExt1 = E('line', { x1: 20, y1: -40, x2: 220, y2: -60, stroke: '#FFE45C', 'stroke-width': 3, 'stroke-dasharray': '8 6' }, gRay);
  const dExt2 = E('line', { x1: 20, y1: 15, x2: 220, y2: -60, stroke: '#38BDF8', 'stroke-width': 3, 'stroke-dasharray': '8 6' }, gRay);

  // Cute Eye icon near (-138, 20)
  const eyeG = G(gRay);
  E('path', { d: 'M-22,0 Q0,-16 22,0 Q0,16 -22,0 Z', fill: '#F8FAFC', stroke: '#0F172A', 'stroke-width': 2.5 }, eyeG);
  E('circle', { cx: 6, cy: 0, r: 7, fill: '#0284C7' }, eyeG);
  E('circle', { cx: 8, cy: 0, r: 3.5, fill: '#0F172A' }, eyeG);
  tr(eyeG, -142, 20);
  T(gRay, -142, 50, 'Eye', { size: 16, weight: 800, anchor: 'middle', fill: '#E2E8F0' });

  T(gRay, 0, 174, '1. Two rays to mirror   ·   2. Reflect (**i = r**)   ·   3. Trace **dashed** back!', { size: 19, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });

  // 5. Real vs Virtual Image Compare Card (virtual)
  const cVirt = sci11Compare(d.fg,
    { title: 'VIRTUAL IMAGE (Mirror)', col: SCI11.rose,
      body: '• Rays only **APPEAR** to diverge from behind mirror\n• **No real light** passes through it\n• **CANNOT** be formed on a screen' },
    { title: 'REAL IMAGE (Screen)', col: SCI11.emerald,
      body: '• Real rays **actually converge** at the image\n• **CAN** be projected onto a screen\n• Example: camera / projector lens' },
    { w: 730 });

  d.shot(0, { set: 'room', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'deadpan' } } })
    .shot(at('law') - 0.05, { set: 'stage', cast: { joule: { x: 205, y: 475, s: 0.98, mood: 'smug' } } })
    .shot(at('mirror') - 0.05, { set: 'stage', cast: { rohan: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('raycon') - 0.05, { set: 'room', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('virtual') - 0.05, { conf: 'joule', cast: { joule: { x: 235, y: 435, s: 1.0, mood: 'happy' } } });

  d.pop(gNorm, at('normal') + 0.05, end('law') + 0.25, 780, 385);
  d.pop(normStamp, at('law') + 0.35, end('law') + 0.2, 780, 492, 0.56);
  d.pop(sMirror, at('mirror') + 0.05, end('mirror') + 0.2, 780, 385);
  d.pop(gRay, at('raycon') + 0.05, end('raycon') + 0.2, 780, 385);
  d.pop(cVirt, at('virtual') + 0.06, end('virtual') + 0.3, 785, 385);

  return t => {
    d.upd(t);
    if (t >= at('normal') && t <= end('law') + 0.3) {
      incRay.set(P(t, at('normal') + 0.2, 0.65, easeOut));
      refRay.set(P(t, mid('normal', 0.45), 0.65, easeOut));
      const inLaw = t >= at('law');
      op(trapG, inLaw ? P(t, at('law') + 0.1, 0.35, linear) : 0);
      op(calcChip, inLaw ? P(t, mid('law', 0.35), 0.35, pop) : 0);
      setText(lblI, inLaw ? 'i = 55°' : 'i');
      setText(lblR, inLaw ? 'r = 55°' : 'r');
      if (inLaw) normStamp.set(P(t, at('law') + 0.35, 0.35, linear));
    }
    if (t >= at('mirror') && t <= end('mirror') + 0.3) {
      const f = clamp((t - at('mirror')) / Math.max(0.1, end('mirror') - at('mirror')));
      sMirror.step(1 + f * 4.6);
    }
    if (t >= at('raycon') && t <= end('raycon') + 0.3) {
      r1In.set(P(t, at('raycon') + 0.15, 0.55, easeOut));
      r2In.set(P(t, at('raycon') + 0.35, 0.55, easeOut));
      r1Out.set(P(t, mid('raycon', 0.3), 0.55, easeOut));
      r2Out.set(P(t, mid('raycon', 0.4), 0.55, easeOut));
      const pExt = P(t, mid('raycon', 0.55), 0.5, linear);
      op(dExt1, pExt);
      op(dExt2, pExt);
      op(vImg, P(t, mid('raycon', 0.72), 0.4, pop));
    }
  };
});
