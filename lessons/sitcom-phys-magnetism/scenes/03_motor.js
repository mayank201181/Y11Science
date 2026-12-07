/* Scene 3: Motor effect, FLHR & DC motor. Two-field catapult interaction, Bespoke animated Fleming's Left-Hand
   3-Axis Orthogonal Force/Field/Current Widget (F-B-I), Worked 3D orientation + Electron Beam trap,
   Force factors + 90° Max vs 0° Parallel Zero gauge, Bespoke animated Rotating DC Motor with Split-Ring Commutator
   & Carbon Brushes reversing coil current every 180°, and Animated Moving-Coil Loudspeaker vibrating cone! */
scene('motor', S => {
  const { at, end, mid } = S;
  const d = sci11Director(S);

  d.add('room', sci11Room(d.bg));
  d.add('stage', sci11StageBg(d.bg));
  d.who('rohan'); d.who('dr_patel'); d.who('cell'); d.who('joule');

  // 1. Motor Effect: Two-Field Catapult Interaction
  const gEff = G(d.fg);
  E('rect', { x: -360, y: -225, width: 720, height: 450, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.sky, 'stroke-width': 4 }, gEff);
  T(gEff, 0, -182, 'THE MOTOR EFFECT — TWO MAGNETIC FIELDS INTERACT', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: -312, y: -102, width: 64, height: 148, rx: 10, fill: '#E8424F' }, gEff);
  T(gEff, -280, -18, 'N', { size: 36, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  E('rect', { x: 248, y: -102, width: 64, height: 148, rx: 10, fill: '#3B82F6' }, gEff);
  T(gEff, 280, -18, 'S', { size: 36, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  // Crowded top lines (reinforce) vs sparse bottom (cancel)
  ['M-244,-82 Q0,-128 244,-82', 'M-244,-54 Q0,-102 244,-54', 'M-244,-26 Q0,-76 244,-26', 'M-244,24 Q0,38 244,24'].forEach((dStr, i) =>
    E('path', { d: dStr, fill: 'none', stroke: i < 3 ? '#34D399' : '#64748B', 'stroke-width': i < 3 ? 3.5 : 2.5, 'stroke-dasharray': i === 3 ? '7 6' : null }, gEff));
  T(gEff, 0, -118, 'FIELDS REINFORCE (STRONG)', { size: 17, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(gEff, 0, 56, 'FIELDS PARTLY CANCEL (WEAK)', { size: 17, weight: 800, anchor: 'middle', fill: '#94A3B8' });
  const wireCat = G(gEff);
  E('circle', { r: 22, fill: '#0F172A', stroke: '#F59E0B', 'stroke-width': 4.5 }, wireCat);
  E('path', { d: 'M-10,-10 L10,10 M10,-10 L-10,10', stroke: '#F59E0B', 'stroke-width': 4 }, wireCat);
  const pushArr = arrow(gEff, 0, 12, 0, 114, { color: '#FFE45C', width: 7, head: 17 });
  T(gEff, 112, 100, 'FORCE PUSHES\nSTRONG → WEAK!', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C', lh: 21 });
  T(gEff, 0, 184, 'Wire circular field + Magnet uniform field → **Motor-effect force!**', { size: 20, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB });

  // 2. Bespoke Animated Fleming's Left-Hand 3-Axis Orthogonal Widget (F-B-I)
  const gFLHR = G(d.fg);
  E('rect', { x: -360, y: -230, width: 720, height: 460, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.gold, 'stroke-width': 4 }, gFLHR);
  T(gFLHR, 0, -186, "FLEMING'S LEFT-HAND RULE (FLHR) — 3 AXES AT 90°", { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const axesG = G(gFLHR); tr(axesG, -158, 22);
  // 90-degree right-angle corner indicators
  E('path', { d: 'M0,-28 L28,-28 L28,0', fill: 'none', stroke: '#94A3B8', 'stroke-width': 2.5 }, axesG);
  E('path', { d: 'M0,-24 L-20,-8 L-20,16', fill: 'none', stroke: '#94A3B8', 'stroke-width': 2.5 }, axesG);
  E('path', { d: 'M24,0 L4,16 L-20,16', fill: 'none', stroke: '#94A3B8', 'stroke-width': 2.5 }, axesG);
  const axThumb = arrow(axesG, 0, 0, 0, -146, { color: '#FFE45C', width: 9, head: 20 });
  const axFirst = arrow(axesG, 0, 0, 178, 0, { color: '#38BDF8', width: 9, head: 20 });
  const axSec = arrow(axesG, 0, 0, -112, 86, { color: '#FB7185', width: 9, head: 20 });
  E('circle', { r: 10, fill: '#FFFFFF', stroke: '#0F172A', 'stroke-width': 3 }, axesG);
  T(axesG, 18, -160, 'thuMb = MOTION / FORCE (F)', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(axesG, 128, -28, 'First = FIELD\n(B: N → S)', { size: 17, weight: 800, anchor: 'middle', fill: '#38BDF8', lh: 21 });
  T(axesG, -86, 118, 'seCond = CURRENT\n(I: + → −)', { size: 17, weight: 800, anchor: 'middle', fill: '#FB7185', lh: 21 });
  // Right-side FBI memory box (cleanly right of axesG!)
  E('rect', { x: 108, y: -134, width: 226, height: 224, rx: 16, fill: 'rgba(245,183,49,0.1)', stroke: '#F5B731', 'stroke-width': 3 }, gFLHR);
  T(gFLHR, 221, -96, 'LEFT HAND: F-B-I', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(gFLHR, 221, -52, '**F** = Force (thuMb)', { size: 18, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(gFLHR, 221, -10, '**B** = Field (1st: N→S)', { size: 18, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#38BDF8', font: FB });
  T(gFLHR, 221, 32, '**I** = Current (2nd: +→−)', { size: 18, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FB7185', font: FB });
  T(gFLHR, 221, 72, 'All 3 mutually 90°!', { size: 17, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });
  T(gFLHR, 0, 198, 'Motor effect ALWAYS uses the **LEFT hand**!', { size: 21, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  // 3. Worked 3D Direction Example + Electron Beam Trap
  const gEx = G(d.fg);
  E('rect', { x: -360, y: -225, width: 720, height: 450, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.accent, 'stroke-width': 4 }, gEx);
  T(gEx, 0, -180, 'WORKED FLHR EXAMPLE & ELECTRON-BEAM TRAP', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const stepsEx = sci11Steps(gEx, 'FIELD DOWN  +  CURRENT EAST  =  ?', [
    ['1ST (FIELD)', 'Point First finger **vertically DOWN**'],
    ['2ND (CURR)', 'Point seCond finger **EAST** (+ → −)'],
    ['THUMB (F)', 'Left thuMb points **NORTH**!'],
  ], { w: 660, stroke: SCI11.emerald });
  tr(stepsEx, 0, -40);
  const eTrap = sci11Card(gEx,
    '**ELECTRON BEAM TRAP:** Electrons are **negative (−)**, so conventional current points **OPPOSITE** to electron motion before using FLHR!',
    { w: 660, size: 21, tab: 'EXAM TRAP', tabCol: '#B91C1C', stroke: '#FF6B6B', boldFill: '#FFE45C' });
  tr(eTrap, 0, 148);

  // 4. Size of Force + Angle Gauge (90° Max vs 0° Parallel Zero)
  const gSize = G(d.fg);
  E('rect', { x: -360, y: -230, width: 720, height: 460, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.gold, 'stroke-width': 4 }, gSize);
  T(gSize, 0, -186, 'SIZE OF MOTOR FORCE (EXT: F = B I L)', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Top 3 factor pills
  const pB = chip(gSize, 'Stronger Field ↑', { size: 19, fill: '#1E3A5F', stroke: '#38BDF8', sw: 2.5, color: '#FFFFFF' });
  const pI = chip(gSize, 'Larger Current ↑', { size: 19, fill: '#7F1D1D', stroke: '#FB7185', sw: 2.5, color: '#FFFFFF' });
  const pL = chip(gSize, 'Longer Wire / Turns ↑', { size: 19, fill: '#14532D', stroke: '#56D69B', sw: 2.5, color: '#FFFFFF' });
  tr(pB, -218, -124); tr(pI, 0, -124); tr(pL, 224, -124);
  // Left vs Right angle panels
  E('rect', { x: -332, y: -76, width: 320, height: 220, rx: 16, fill: 'rgba(34,197,94,0.12)', stroke: '#56D69B', 'stroke-width': 3 }, gSize);
  T(gSize, -172, -40, 'PERPENDICULAR (90°)', { size: 20, weight: 800, anchor: 'middle', fill: '#56D69B' });
  [-10, 22, 54].forEach(yy => arrow(gSize, -298, yy, -46, yy, { color: '#38BDF8', width: 3, head: 9 }));
  E('line', { x1: -172, y1: -24, x2: -172, y2: 72, stroke: '#F59E0B', 'stroke-width': 7, 'stroke-linecap': 'round' }, gSize);
  T(gSize, -172, 114, '**MAXIMUM FORCE!**', { size: 22, weight: 800, anchor: 'middle', fill: '#56D69B', boldFill: '#56D69B' });

  E('rect', { x: 12, y: -76, width: 320, height: 220, rx: 16, fill: 'rgba(239,68,68,0.12)', stroke: '#FF6B6B', 'stroke-width': 3 }, gSize);
  T(gSize, 172, -40, 'PARALLEL (0°)', { size: 20, weight: 800, anchor: 'middle', fill: '#FF6B6B' });
  [-10, 22, 54].forEach(yy => arrow(gSize, 46, yy, 298, yy, { color: '#38BDF8', width: 3, head: 9 }));
  E('line', { x1: 86, y1: 22, x2: 258, y2: 22, stroke: '#F59E0B', 'stroke-width': 7, 'stroke-linecap': 'round' }, gSize);
  T(gSize, 172, 114, '**ZERO FORCE (0 N)!**', { size: 22, weight: 800, anchor: 'middle', fill: '#FF6B6B', boldFill: '#FF6B6B' });
  T(gSize, 0, 192, 'Note: Edexcel 4PH1 tests these factors qualitatively (**F = BIL** is extension)', { size: 18, weight: 700, anchor: 'middle', fill: '#CBD5E1', boldFill: '#FFE45C', font: FB });

  // 5. Bespoke Animated Rotating DC Motor Coil + Torque Meter
  const gDC = G(d.fg);
  E('rect', { x: -360, y: -230, width: 720, height: 460, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.accent, 'stroke-width': 4 }, gDC);
  T(gDC, 0, -186, 'SIMPLE DC MOTOR — OPPOSITE FORCES CREATE TORQUE', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // N and S magnet poles
  E('rect', { x: -324, y: -112, width: 66, height: 186, rx: 10, fill: '#E8424F' }, gDC);
  T(gDC, -291, -10, 'N', { size: 36, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  E('rect', { x: 258, y: -112, width: 66, height: 186, rx: 10, fill: '#3B82F6' }, gDC);
  T(gDC, 291, -10, 'S', { size: 36, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  [-74, -20, 34].forEach(yy => E('line', { x1: -252, y1: yy, x2: 252, y2: yy, stroke: '#34D399', 'stroke-width': 2.5, 'stroke-dasharray': '8 6', opacity: 0.65 }, gDC));
  // Rotating end-on view of coil (clearer & physically accurate torque!)
  const coilPivot = G(gDC); tr(coilPivot, 0, -20);
  const coilArm = E('line', { x1: -116, y1: 0, x2: 116, y2: 0, stroke: '#F59E0B', 'stroke-width': 9, 'stroke-linecap': 'round' }, coilPivot);
  const wireA = E('circle', { cx: -116, cy: 0, r: 17, fill: '#0F172A', stroke: '#FB7185', 'stroke-width': 4 }, coilPivot);
  const wireB = E('circle', { cx: 116, cy: 0, r: 17, fill: '#0F172A', stroke: '#38BDF8', 'stroke-width': 4 }, coilPivot);
  E('circle', { r: 7, fill: '#CBD5E1' }, coilPivot);
  // Up/Down force arrows tracking coil sides
  const fUp = G(gDC); arrow(fUp, 0, 0, 0, -76, { color: '#56D69B', width: 6, head: 14 });
  T(fUp, -38, -42, 'F ↑', { size: 19, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const fDn = G(gDC); arrow(fDn, 0, 0, 0, 76, { color: '#FFE45C', width: 6, head: 14 });
  T(fDn, 42, 46, 'F ↓', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Torque gauge bar at bottom
  const tqMeter = meter(gDC, { w: 280, h: 24, color: '#FFE45C', label: 'Torque (Max horizontal · 0 vertical)', labelSize: 17, labelFill: '#E2E8F0' });
  tr(tqMeter, -140, 128);
  T(gDC, 0, 198, 'Plane **parallel** to field = **MAX torque** · Plane **perpendicular** = **0 (dead-centre)**', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  // 6. Bespoke Animated Split-Ring Commutator & Carbon Brushes (180° flip!)
  const gComm = G(d.fg);
  E('rect', { x: -360, y: -230, width: 720, height: 460, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.gold, 'stroke-width': 4 }, gComm);
  T(gComm, 0, -186, 'SPLIT-RING COMMUTATOR — FLIPS CURRENT EVERY 180°!', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const commG = G(gComm); tr(commG, -168, -16);
  // Two semicircular halves rotating together
  const ringRot = G(commG);
  E('path', { d: 'M-72,-10 A72,72 0 0 1 72,-10', fill: 'none', stroke: '#A78BFA', 'stroke-width': 16, 'stroke-linecap': 'butt' }, ringRot);
  E('path', { d: 'M72,10 A72,72 0 0 1 -72,10', fill: 'none', stroke: '#38BDF8', 'stroke-width': 16, 'stroke-linecap': 'butt' }, ringRot);
  E('circle', { r: 20, fill: '#1E293B', stroke: '#94A3B8', 'stroke-width': 3 }, commG);
  // Stationary carbon brushes
  E('rect', { x: -110, y: -18, width: 30, height: 36, rx: 5, fill: '#475569', stroke: '#FFFFFF', 'stroke-width': 2.5 }, commG);
  E('rect', { x: 80, y: -18, width: 30, height: 36, rx: 5, fill: '#475569', stroke: '#FFFFFF', 'stroke-width': 2.5 }, commG);
  T(commG, -95, 42, 'Brush +', { size: 15, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(commG, 95, 42, 'Brush −', { size: 15, weight: 800, anchor: 'middle', fill: '#93C5FD' });
  T(commG, 0, 122, 'Gap flips coil current\nevery half-turn (180°)', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB, lh: 22 });

  // Right explanation card
  E('rect', { x: 18, y: -136, width: 316, height: 280, rx: 16, fill: 'rgba(255,255,255,0.05)', stroke: '#56D69B', 'stroke-width': 3 }, gComm);
  T(gComm, 176, -98, 'WHY CONTINUOUS SPIN?', { size: 20, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(gComm, 176, -54, '1. Reverses coil current at\n   vertical **dead-centre**', { size: 18, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB, lh: 24 });
  T(gComm, 176, 12, '2. Momentum carries coil past;\n   torque stays **SAME WAY!**', { size: 18, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB, lh: 24 });
  T(gComm, 176, 86, '• Swap **1** (battery OR magnet)\n  → spin **REVERSES**\n• Swap **BOTH** → **SAME spin!**', { size: 17, weight: 800, anchor: 'middle', fill: '#CBD5E1', boldFill: '#FFE45C', font: FB, lh: 23 });
  T(gComm, 0, 194, 'Without a split-ring commutator, a DC coil just oscillates back & forth!', { size: 18, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });

  // 7. Animated Moving-Coil Loudspeaker
  const gSpk = G(d.fg);
  E('rect', { x: -360, y: -225, width: 720, height: 450, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.emerald, 'stroke-width': 4 }, gSpk);
  T(gSpk, 0, -180, 'MOVING-COIL LOUDSPEAKER = MOTOR EFFECT!', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Permanent magnet housing on left
  E('rect', { x: -292, y: -110, width: 120, height: 44, rx: 6, fill: '#E8424F' }, gSpk);
  E('rect', { x: -292, y: -40, width: 92, height: 44, rx: 6, fill: '#3B82F6' }, gSpk);
  E('rect', { x: -292, y: 30, width: 120, height: 44, rx: 6, fill: '#E8424F' }, gSpk);
  T(gSpk, -232, -82, 'N', { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(gSpk, -246, -12, 'S', { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(gSpk, -232, 58, 'N', { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  // Moving coil + paper cone
  const coneG = G(gSpk);
  E('rect', { x: -180, y: -54, width: 42, height: 72, rx: 6, fill: 'none', stroke: '#F59E0B', 'stroke-width': 6 }, coneG);
  E('path', { d: 'M-138,-48 L-28,-132 L-16,-132 L-16,96 L-28,96 L-138,12 Z', fill: 'rgba(56,189,248,0.22)', stroke: '#38BDF8', 'stroke-width': 4 }, coneG);
  T(coneG, -78, -12, 'PAPER\nCONE', { size: 16, weight: 800, anchor: 'middle', fill: '#FFFFFF', lh: 20 });
  // Travelling sound wave arcs on right
  const spkWaves = [0, 1, 2, 3].map(() => E('path', { d: 'M0,-70 Q34,0 0,70', fill: 'none', stroke: '#56D69B', 'stroke-width': 5, 'stroke-linecap': 'round' }, gSpk));
  T(gSpk, 176, -110, 'LONGITUDINAL\nSOUND WAVES', { size: 19, weight: 800, anchor: 'middle', fill: '#56D69B', lh: 24 });
  T(gSpk, 0, 152, '**AC** in coil → **reversing motor-effect force** → cone vibrates air!', { size: 20, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(gSpk, 0, 188, 'Frequency of AC = Frequency (pitch) of sound wave!', { size: 18, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  d.shot(0, { set: 'stage', cast: { joule: { x: 205, y: 475, s: 0.96, mood: 'smug' } } })
    .shot(at('flhr') - 0.05, { set: 'stage', cast: { joule: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('example') - 0.05, { set: 'stage', cast: { rohan: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('size') - 0.05, { set: 'room', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('dcmotor') - 0.05, { set: 'stage', cast: { joule: { x: 205, y: 475, s: 0.96, mood: 'smug' } } })
    .shot(at('commutator') - 0.05, { set: 'stage', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('speaker') - 0.05, { set: 'stage', cast: { cell: { x: 205, y: 475, s: 0.96, mood: 'happy' } } });

  d.pop(gEff, at('effect') + 0.05, end('effect') + 0.2, 780, 385);
  d.pop(gFLHR, at('flhr') + 0.05, end('flhr') + 0.2, 780, 385);
  d.pop(gEx, at('example') + 0.05, end('example') + 0.2, 780, 385);
  d.pop(gSize, at('size') + 0.05, end('size') + 0.2, 780, 385);
  d.pop(gDC, at('dcmotor') + 0.05, end('dcmotor') + 0.2, 780, 385);
  d.pop(gComm, at('commutator') + 0.05, end('commutator') + 0.2, 780, 385);
  d.pop(gSpk, at('speaker') + 0.05, end('speaker') + 0.3, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('effect') && t <= end('effect') + 0.3) {
      const f = P(t, mid('effect', 0.25), 0.9, easeOut);
      tr(wireCat, 0, lerp(-18, 22, f));
      pushArr.set(f);
    }
    if (t >= at('flhr') && t <= end('flhr') + 0.3) {
      axFirst.set(P(t, mid('flhr', 0.15), 0.6, easeOut));
      axSec.set(P(t, mid('flhr', 0.4), 0.6, easeOut));
      axThumb.set(P(t, mid('flhr', 0.62), 0.6, easeOut));
    }
    if (t >= at('example') && t <= end('example') + 0.3) {
      const f = P(t, at('example') + 0.15, Math.max(1.8, end('example') - at('example') - 1.2), linear);
      stepsEx.step(1 + f * 3);
    }
    if (t >= at('dcmotor') && t <= end('dcmotor') + 0.3) {
      const ang = (t - at('dcmotor')) * 1.45; // radians, continuous clockwise spin
      const deg = (ang * 180 / Math.PI) % 360;
      tr(coilPivot, 0, -20, 1, deg);
      const ax = Math.cos(ang) * 116, ay = Math.sin(ang) * 116;
      // Left-side wire always pushed UP, right-side wire always pushed DOWN!
      const lx = ax < 0 ? ax : -ax, ly = ax < 0 ? ay : -ay;
      const rx = -lx, ry = -ly;
      tr(fUp, lx, -20 + ly); tr(fDn, rx, -20 + ry);
      // Swap wire colors every half-turn to show commutator reversal!
      const flipped = Math.cos(ang) < 0;
      attr(wireA, 'stroke', flipped ? '#38BDF8' : '#FB7185');
      attr(wireB, 'stroke', flipped ? '#FB7185' : '#38BDF8');
      tqMeter.set(Math.abs(Math.cos(ang)));
      op(coilArm, 1);
    }
    if (t >= at('commutator') && t <= end('commutator') + 0.3) {
      tr(ringRot, 0, 0, 1, ((t - at('commutator')) * 85) % 360);
    }
    if (t >= at('speaker') && t <= end('speaker') + 0.3) {
      const vib = Math.sin(t * 14) * 14;
      tr(coneG, vib, 0);
      spkWaves.forEach((w, i) => {
        const ph = (t * 0.8 + i / spkWaves.length) % 1;
        tr(w, lerp(16, 290, ph), -16, 0.75 + ph * 0.55);
        op(w, Math.sin(ph * Math.PI));
      });
    }
  };
});
