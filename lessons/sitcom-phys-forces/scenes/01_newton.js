/* Scene 1: Forces, Newton's laws & weight. Bespoke animated Newton 1-2-3 Force-Pair Arena:
   contact vs non-contact forces, vector resultant (12 - 7 = 5 N & Pythagoras 3-4-5 N),
   N1L balanced constant-velocity trolley, N2L F = ma (2 kg -> 1.5 m/s², 4 kg -> 0.75 m/s²),
   N3L Earth <-> Book two-body gravity pair vs same-body normal-force trap, Earth vs Moon W = mg,
   and skydiver terminal velocity (drag grows to equal weight -> resultant = 0 N). */
scene('newton', S => {
  const { at, end, mid } = S;
  const d = sci11Director(S);

  d.add('room', sci11Room(d.bg));
  d.add('stage', sci11StageBg(d.bg));
  d.who('rohan'); d.who('dr_patel'); d.who('cell'); d.who('joule');

  // 1. Contact vs Non-Contact forces + 3 effects
  const gWhat = G(d.fg);
  const topWhat = chip(gWhat, 'FORCE = PUSH / PULL  →  CHANGES SHAPE, SPEED OR DIRECTION', { size: 20, fill: '#0F2433', stroke: SCI11.gold, sw: 3, color: '#FFE45C' });
  tr(topWhat, 0, -172);
  const cmpForce = sci11Compare(gWhat,
    { title: 'CONTACT FORCES', col: SCI11.sky, body: 'Objects MUST touch:\n• **Friction** & **drag**\n• **Tension** (ropes/springs)\n• **Normal** reaction & **upthrust**' },
    { title: 'NON-CONTACT (FIELD)', col: SCI11.violet, body: 'Act at a distance:\n• **Gravitational** (weight)\n• **Electrostatic** (charges)\n• **Magnetic** (magnets)' },
    { w: 720 });
  tr(cmpForce, 0, 22);
  const trapWhat = chip(gWhat, 'Exam trap: "speeds up" & "slows down" count as ONE effect (speed)!', { size: 18, fill: '#7F1D1D', stroke: '#FCA5A5', sw: 2.5, color: '#FFFFFF' });
  tr(trapWhat, 0, 198);

  // 2. Vector Resultant Arena (Same-line 12 - 7 = 5 N + Right-angle 3-4-5 N)
  const gVec = G(d.fg);
  E('rect', { x: -360, y: -225, width: 720, height: 450, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.accent, 'stroke-width': 4 }, gVec);
  T(gVec, 0, -180, 'FREE-BODY DIAGRAMS & RESULTANT FORCE', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Left sub-panel: Same line
  E('rect', { x: -332, y: -148, width: 318, height: 318, rx: 16, fill: 'rgba(255,255,255,0.04)', stroke: '#334155', 'stroke-width': 2.5 }, gVec);
  T(gVec, -173, -112, 'ALONG ONE LINE', { size: 21, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  E('rect', { x: -215, y: -44, width: 84, height: 56, rx: 8, fill: '#1E3A5F', stroke: '#38BDF8', 'stroke-width': 3 }, gVec);
  T(gVec, -173, -8, 'BOX', { size: 20, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  const aLeft = arrow(gVec, -215, -16, -295, -16, { color: '#FB923C', width: 5, head: 14 });
  const aRight = arrow(gVec, -131, -16, -32, -16, { color: '#56D69B', width: 6, head: 15 });
  T(gVec, -264, -32, '7 N', { size: 20, weight: 800, anchor: 'middle', fill: '#FB923C' });
  T(gVec, -80, -32, '12 N', { size: 20, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const res1 = chip(gVec, 'Resultant = 12 − 7 = 5 N right', { size: 19, fill: '#14532D', stroke: '#56D69B', sw: 2.5, color: '#FFFFFF' });
  tr(res1, -173, 112);

  // Right sub-panel: Perpendicular 3-4-5 N
  E('rect', { x: 14, y: -148, width: 318, height: 318, rx: 16, fill: 'rgba(255,255,255,0.04)', stroke: '#334155', 'stroke-width': 2.5 }, gVec);
  T(gVec, 173, -112, 'AT 90° (beyond 4PH1)', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const aEast = arrow(gVec, 96, 56, 224, 56, { color: '#38BDF8', width: 5, head: 14 });
  const aNorth = arrow(gVec, 224, 56, 224, -64, { color: '#A78BFA', width: 5, head: 14 });
  const aHyp = arrow(gVec, 96, 56, 224, -64, { color: '#FFE45C', width: 6, head: 16 });
  T(gVec, 160, 84, '3 N east', { size: 19, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(gVec, 274, 2, '4 N\nnorth', { size: 18, weight: 800, anchor: 'middle', fill: '#C4B5FD', lh: 22 });
  T(gVec, 134, -18, '5 N', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const res2 = chip(gVec, '√(3² + 4²) = √25 = 5 N', { size: 19, fill: '#451A03', stroke: '#F5B731', sw: 2.5, color: '#FFE45C' });
  tr(res2, 173, 112);
  T(gVec, 0, 198, '**Vector** = magnitude (newtons, **N**) + direction', { size: 21, weight: 700, anchor: 'middle', fill: '#E2E8F0', boldFill: '#56D69B', font: FB });

  // 3. Newton's 1st Law: Balanced Forces Constant-Velocity Trolley
  const gN1 = G(d.fg);
  E('rect', { x: -360, y: -220, width: 720, height: 440, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.emerald, 'stroke-width': 4 }, gN1);
  T(gN1, 0, -174, "NEWTON'S 1ST LAW — LAW OF INERTIA", { size: 26, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('line', { x1: -310, y1: 42, x2: 310, y2: 42, stroke: '#475569', 'stroke-width': 5 }, gN1);
  const n1Trolley = G(gN1);
  E('rect', { x: -62, y: -56, width: 124, height: 56, rx: 10, fill: '#0F766E', stroke: '#56D69B', 'stroke-width': 3.5 }, n1Trolley);
  T(n1Trolley, 0, -21, 'TROLLEY', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  [-38, 38].forEach(wx => E('circle', { cx: wx, cy: 10, r: 12, fill: '#1E293B', stroke: '#CBD5E1', 'stroke-width': 3 }, n1Trolley));
  arrow(n1Trolley, 62, -28, 152, -28, { color: '#56D69B', width: 6, head: 14 });
  arrow(n1Trolley, -62, -28, -152, -28, { color: '#FB923C', width: 6, head: 14 });
  T(n1Trolley, 114, -44, '5 N →', { size: 19, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(n1Trolley, -114, -44, '← 5 N', { size: 19, weight: 800, anchor: 'middle', fill: '#FB923C' });
  const n1Badge = chip(gN1, 'BALANCED FORCES (RESULTANT = 0 N)', { size: 22, fill: '#14532D', stroke: '#56D69B', sw: 3, color: '#FFFFFF' });
  tr(n1Badge, 0, -104);
  T(gN1, 0, 108, 'Stays at rest  OR  moves at **CONSTANT VELOCITY** in a straight line!', { size: 22, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB });
  T(gN1, 0, 154, '✗ NEVER say a moving object needs a force to keep moving!', { size: 20, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });

  // 4. Newton's 2nd Law: F = ma (2 kg vs 4 kg animated race)
  const gN2 = G(d.fg);
  E('rect', { x: -360, y: -230, width: 720, height: 460, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.gold, 'stroke-width': 4 }, gN2);
  T(gN2, 0, -186, "NEWTON'S 2ND LAW:  F = m a  (N = kg × m/s²)", { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(gN2, 0, -148, 'Push = 8 N right  ·  Friction = 5 N left  →  Resultant F = 3 N right', { size: 20, weight: 700, anchor: 'middle', fill: '#38BDF8', font: FB });
  // Lane 1: 2 kg
  E('rect', { x: -328, y: -116, width: 656, height: 118, rx: 14, fill: 'rgba(56,189,248,0.08)', stroke: '#38BDF8', 'stroke-width': 2.5 }, gN2);
  T(gN2, -308, -82, 'LANE A: 2 kg book  →  a = 3 ÷ 2 = **1.5 m/s²**', { size: 21, weight: 800, fill: '#FFFFFF', boldFill: '#56D69B', font: FB });
  const blk2 = G(gN2);
  E('rect', { x: -42, y: -22, width: 84, height: 44, rx: 8, fill: '#0284C7', stroke: '#FFFFFF', 'stroke-width': 2.5 }, blk2);
  T(blk2, 0, 7, '2 kg', { size: 21, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  arrow(blk2, 42, 0, 108, 0, { color: '#56D69B', width: 5, head: 13 });
  T(blk2, 82, -14, '3 N', { size: 17, weight: 800, anchor: 'middle', fill: '#56D69B' });
  // Lane 2: 4 kg
  E('rect', { x: -328, y: 22, width: 656, height: 118, rx: 14, fill: 'rgba(245,183,49,0.08)', stroke: '#F5B731', 'stroke-width': 2.5 }, gN2);
  T(gN2, -308, 56, 'LANE B: 4 kg book  →  a = 3 ÷ 4 = **0.75 m/s²** (half!)', { size: 21, weight: 800, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  const blk4 = G(gN2);
  E('rect', { x: -56, y: -24, width: 112, height: 48, rx: 8, fill: '#B45309', stroke: '#FFE45C', 'stroke-width': 2.5 }, blk4);
  T(blk4, 0, 7, '4 kg', { size: 21, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  arrow(blk4, 56, 0, 122, 0, { color: '#FFE45C', width: 5, head: 13 });
  T(blk4, 96, -14, '3 N', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(gN2, 0, 186, 'Double mass for the same resultant force → **halves acceleration**!', { size: 22, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });

  // 5. Newton's 3rd Law: Force-Pair Arena (Earth <-> Book vs Table Trap)
  const gN3 = G(d.fg);
  E('rect', { x: -360, y: -230, width: 720, height: 460, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.accent, 'stroke-width': 4 }, gN3);
  T(gN3, 0, -184, "NEWTON'S 3RD LAW — FORCE-PAIR ARENA", { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Left box: TRUE N3L PAIR
  E('rect', { x: -334, y: -148, width: 324, height: 326, rx: 16, fill: 'rgba(20,83,45,0.34)', stroke: '#56D69B', 'stroke-width': 3.5 }, gN3);
  T(gN3, -172, -116, '✓ TRUE N3L PAIR', { size: 22, weight: 800, anchor: 'middle', fill: '#56D69B' });
  E('rect', { x: -214, y: -96, width: 84, height: 38, rx: 8, fill: '#0284C7', stroke: '#FFFFFF', 'stroke-width': 2.5 }, gN3);
  T(gN3, -172, -71, 'BOOK', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  const earthOrb = E('circle', { cx: -172, cy: 58, r: 39, fill: ball('#22C55E', '#0F766E'), stroke: '#99F6E4', 'stroke-width': 3 }, gN3);
  T(gN3, -172, 65, 'EARTH', { size: 17, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  const gDown = arrow(gN3, -196, -54, -196, 14, { color: '#FFE45C', width: 5, head: 13 });
  const gUp = arrow(gN3, -148, 14, -148, -54, { color: '#56D69B', width: 5, head: 13 });
  T(gN3, -264, -16, 'Earth\npulls\nbook', { size: 15, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB, lh: 18 });
  T(gN3, -84, -16, 'Book\npulls\nEarth', { size: 15, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB, lh: 18 });
  T(gN3, -172, 134, 'SAME TYPE (gravity)\n2 DIFFERENT BODIES!', { size: 17, weight: 800, anchor: 'middle', fill: '#56D69B', lh: 21 });

  // Right box: CLASSIC TRAP
  E('rect', { x: 10, y: -148, width: 324, height: 326, rx: 16, fill: 'rgba(127,29,29,0.34)', stroke: '#FF6B6B', 'stroke-width': 3.5 }, gN3);
  T(gN3, 172, -112, '✗ NOT AN N3L PAIR', { size: 22, weight: 800, anchor: 'middle', fill: '#FF6B6B' });
  E('rect', { x: 128, y: -38, width: 88, height: 42, rx: 8, fill: '#1E3A5F', stroke: '#94A3B8', 'stroke-width': 2.5 }, gN3);
  T(gN3, 172, -11, 'BOOK', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  E('rect', { x: 76, y: 4, width: 192, height: 14, rx: 4, fill: '#92400E', stroke: '#F59E0B', 'stroke-width': 2 }, gN3);
  arrow(gN3, 172, -38, 172, -92, { color: '#38BDF8', width: 5, head: 13 });
  arrow(gN3, 172, 18, 172, 72, { color: '#FB7185', width: 5, head: 13 });
  T(gN3, 250, -64, 'Normal\n(contact)', { size: 15, weight: 800, anchor: 'middle', fill: '#38BDF8', font: FB, lh: 18 });
  T(gN3, 250, 52, 'Weight\n(gravity)', { size: 15, weight: 800, anchor: 'middle', fill: '#FB7185', font: FB, lh: 18 });
  const trapX = cross(gN3, 36, '#EF4444');
  tr(trapX, 172, -16);
  T(gN3, 172, 130, 'Both act on the SAME book\n& DIFFERENT force types!', { size: 17, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB, lh: 22 });
  T(gN3, 0, 204, 'Equal & opposite on DIFFERENT objects → **N3L pairs NEVER cancel!**', { size: 20, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  // 6. Mass vs Weight: Earth vs Moon (90 kg astronaut)
  const gMW = G(d.fg);
  E('rect', { x: -360, y: -220, width: 720, height: 440, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.gold, 'stroke-width': 4 }, gMW);
  T(gMW, 0, -174, 'MASS (kg, SCALAR)  vs  WEIGHT W = m g (N, VECTOR)', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const cmpMW = sci11Compare(gMW,
    { title: 'EARTH  (g = 10 N/kg)', col: SCI11.sky, body: '• Mass = **90 kg**\n• Weight = 90 × 10\n  = **900 N**' },
    { title: 'MOON  (g = 1.6 N/kg)', col: SCI11.emerald, body: '• Mass = **90 kg** (same!)\n• Weight = 90 × 1.6\n  = **144 N**' },
    { w: 660 });
  tr(cmpMW, 0, -2);
  T(gMW, 0, 174, 'Mass = amount of matter (**constant**) · Weight = gravity force (**changes with g**)', { size: 17.5, weight: 800, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });

  // 7. Terminal Velocity Skydiver Arena
  const gTerm = G(d.fg);
  E('rect', { x: -360, y: -225, width: 720, height: 450, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.sky, 'stroke-width': 4 }, gTerm);
  T(gTerm, 0, -178, 'AIR RESISTANCE (DRAG) & TERMINAL VELOCITY', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Skydiver silhouette in clean left column
  const diverG = G(gTerm); tr(diverG, -225, 10);
  E('circle', { cx: 0, cy: -22, r: 17, fill: '#38BDF8', stroke: '#FFFFFF', 'stroke-width': 3 }, diverG);
  E('path', { d: 'M-34,6 Q0,-10 34,6 L22,26 L-22,26 Z', fill: '#0284C7', stroke: '#FFFFFF', 'stroke-width': 3 }, diverG);
  // Constant weight arrow down
  arrow(diverG, 0, 30, 0, 128, { color: '#FB7185', width: 7, head: 15 });
  T(diverG, 0, 152, 'Weight (constant)', { size: 16, weight: 800, anchor: 'middle', fill: '#FB7185', font: FB });
  // Growing drag arrow up
  const dragLine = E('line', { x1: 0, y1: -44, x2: 0, y2: -74, stroke: '#56D69B', 'stroke-width': 7, 'stroke-linecap': 'round' }, diverG);
  const dragHead = E('polygon', { points: '0,-14 -11,8 11,8', fill: '#56D69B' }, diverG);
  const dragLbl = T(diverG, 0, -148, 'Drag ↑', { size: 17, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });
  // Clean custom 3-row sequence card on right (fits 100% inside x = -96..336)
  const termBox = G(gTerm); tr(termBox, 120, 10);
  E('rect', { x: -214, y: -145, width: 428, height: 290, rx: 18, fill: 'rgba(255,255,255,0.04)', stroke: SCI11.emerald, 'stroke-width': 3 }, termBox);
  T(termBox, 0, -108, 'FALLING SEQUENCE', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const termRows = [
    ['1. START', 'Speed = 0 → accelerates down', -52],
    ['2. FASTER', 'Speed rises → **drag increases**', 22],
    ['3. TERMINAL', '**Drag = Weight** → **0 N, a = 0!**', 96],
  ].map(([tag, desc, ry]) => {
    const r = G(termBox); tr(r, 0, ry);
    E('rect', { x: -196, y: -24, width: 126, height: 44, rx: 10, fill: 'rgba(245,183,49,0.18)', stroke: SCI11.gold, 'stroke-width': 2 }, r);
    T(r, -133, 6, tag, { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    T(r, -56, 6, desc, { size: 17.5, weight: 700, fill: '#FFFFFF', boldFill: '#56D69B', font: FB });
    return r;
  });
  const sTerm = { step: n => termRows.forEach((r, i) => op(r, clamp(n - i))) };

  d.shot(0, { set: 'room', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('vec') - 0.05, { set: 'stage', cast: { joule: { x: 205, y: 475, s: 0.96, mood: 'smug' } } })
    .shot(at('n1l') - 0.05, { set: 'stage', cast: { joule: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('n2l') - 0.05, { set: 'stage', cast: { rohan: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('n3l') - 0.05, { set: 'room', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'deadpan' } } })
    .shot(at('masswt') - 0.05, { conf: 'joule', cast: { joule: { x: 245, y: 440, s: 1.0, mood: 'smug' } } })
    .shot(at('term') - 0.05, { set: 'stage', cast: { cell: { x: 205, y: 475, s: 0.96, mood: 'happy' } } });

  d.pop(gWhat, at('what') + 0.05, end('what') + 0.2, 780, 385);
  d.pop(gVec, at('vec') + 0.05, end('vec') + 0.2, 780, 385);
  d.pop(gN1, at('n1l') + 0.05, end('n1l') + 0.2, 780, 385);
  d.pop(gN2, at('n2l') + 0.05, end('n2l') + 0.2, 780, 385);
  d.pop(gN3, at('n3l') + 0.05, end('n3l') + 0.2, 780, 385);
  d.pop(gMW, at('masswt') + 0.05, end('masswt') + 0.2, 785, 385);
  d.pop(gTerm, at('term') + 0.05, end('term') + 0.3, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('vec') && t <= end('vec') + 0.3) {
      const p1 = P(t, mid('vec', 0.22), 0.7, easeOut);
      const p2 = P(t, mid('vec', 0.52), 0.7, easeOut);
      aLeft.set(p1); aRight.set(p1);
      aEast.set(p2); aNorth.set(p2); aHyp.set(P(t, mid('vec', 0.68), 0.6, easeOut));
    }
    if (t >= at('n1l') && t <= end('n1l') + 0.3) {
      const cyc = ((t - at('n1l')) * 0.28) % 1;
      tr(n1Trolley, lerp(-125, 125, cyc), 22);
    }
    if (t >= at('n2l') && t <= end('n2l') + 0.3) {
      const f = P(t, at('n2l') + 0.4, Math.max(2.0, end('n2l') - at('n2l') - 0.8), linear);
      const u = clamp(f);
      // Kinematic displacement proportional to a * u^2 (1.5 vs 0.75)
      tr(blk2, lerp(-220, 170, u * u), -34);
      tr(blk4, lerp(-220, -25, u * u), 104);
    }
    if (t >= at('n3l') && t <= end('n3l') + 0.3) {
      const p = P(t, mid('n3l', 0.18), 0.7, easeOut);
      gDown.set(p); gUp.set(p);
      op(trapX, P(t, mid('n3l', 0.65), 0.3, pop));
    }
    if (t >= at('term') && t <= end('term') + 0.3) {
      const f = P(t, at('term') + 0.3, Math.max(2.0, end('term') - at('term') - 0.8), easeOut);
      const tip = lerp(-68, -124, f);
      attr(dragLine, 'y2', tip);
      tr(dragHead, 0, tip);
      setText(dragLbl, f > 0.8 ? 'Drag = Weight!' : 'Drag ↑');
      sTerm.step(1 + f * 2.5);
    }
  };
});
