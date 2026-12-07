/* Scene 1: Scalars, vectors & acceleration. Scalar vs Vector compare card, animated Curved Path vs
   Straight-Line Displacement diagram, 400 m Circular Lap (v_avg = 0) + 300/400/500 m Pythagoras
   panel, Circular Motion rotating velocity-vector spinner, a = (v - u) / t worked examples, and
   vertical ball-throw apex diagram (v = 0 yet a = 10 m/s² downward!). */
scene('vectors', S => {
  const { at, end, mid } = S;
  const d = sci11Director(S);

  d.add('stage', sci11StageBg(d.bg));
  d.add('room', sci11Room(d.bg));
  d.who('rohan'); d.who('dr_patel'); d.who('joule');

  // 1. Scalar vs Vector comparison
  const cSV = sci11Compare(d.fg,
    { title: 'SCALAR (size only)', col: SCI11.sky,
      body: 'Has **magnitude ONLY**\n• Distance\n• Speed\n• Mass, time, energy' },
    { title: 'VECTOR (size + dir)', col: SCI11.emerald,
      body: 'Has **magnitude + direction**\n• Displacement\n• Velocity & acceleration\n• Force & momentum' },
    { w: 730 });

  // 2. Bespoke Distance vs Displacement Curved Path + Straight Arrow
  const gDD = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.accent, 'stroke-width': 4 }, gDD);
  T(gDD, 0, -168, 'DISTANCE (SCALAR)  vs  DISPLACEMENT (VECTOR)', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Curved path (distance)
  E('path', { d: 'M-265,65 Q-130,-115 20,-35 Q165,45 255,-95', fill: 'none', stroke: '#38BDF8', 'stroke-width': 7, 'stroke-dasharray': '14 8', 'stroke-linecap': 'round' }, gDD);
  // Straight displacement arrow
  const dispArr = arrow(gDD, -265, 65, 250, -92, { color: '#56D69B', width: 7, head: 20 });
  // Start & Finish markers
  E('circle', { cx: -265, cy: 65, r: 12, fill: '#FFE45C', stroke: '#0F172A', 'stroke-width': 3 }, gDD);
  T(gDD, -265, 102, 'START', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('circle', { cx: 255, cy: -95, r: 12, fill: '#F06A8A', stroke: '#0F172A', 'stroke-width': 3 }, gDD);
  T(gDD, 255, -118, 'FINISH', { size: 20, weight: 800, anchor: 'middle', fill: '#F06A8A' });
  // Animated runner orb on curved path
  const runDot = E('circle', { cx: -265, cy: 65, r: 11, fill: '#FFFFFF', stroke: '#38BDF8', 'stroke-width': 4 }, gDD);
  // Legend labels
  T(gDD, -95, -96, 'Distance = total curved path', { size: 20, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(gDD, 65, 42, 'Displacement = straight line + direction', { size: 20, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(gDD, 0, 162, '**Speed** = distance ÷ time   ·   **Velocity** = speed + stated direction', { size: 21, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });

  // 3. Bespoke 400 m Circular Lap + 300/400/500 m Pythagoras
  const gLap = G(d.fg);
  E('rect', { x: -360, y: -225, width: 720, height: 450, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.gold, 'stroke-width': 4 }, gLap);
  T(gLap, 0, -180, 'WORKED EXAMPLES: SPEED vs VELOCITY', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Left panel: 400 m lap
  E('rect', { x: -336, y: -148, width: 326, height: 342, rx: 16, fill: 'rgba(255,255,255,0.05)', stroke: '#38BDF8', 'stroke-width': 3 }, gLap);
  T(gLap, -173, -114, '400 m LAP IN 50 s', { size: 21, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  E('circle', { cx: -173, cy: -16, r: 66, fill: 'none', stroke: '#38BDF8', 'stroke-width': 6, 'stroke-dasharray': '10 6' }, gLap);
  E('circle', { cx: -173, cy: 50, r: 9, fill: '#FFE45C', stroke: '#0F172A', 'stroke-width': 2.5 }, gLap);
  const lapDot = E('circle', { cx: -173, cy: 50, r: 10, fill: '#56D69B', stroke: '#FFFFFF', 'stroke-width': 2.5 }, gLap);
  T(gLap, -173, -10, 'Start =\nFinish!', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C', lh: 21 });
  T(gLap, -173, 102, 'Avg speed = 400 ÷ 50 = **8.0 m/s**', { size: 18, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#38BDF8', font: FB });
  T(gLap, -173, 134, 'Displacement = **0 m**', { size: 18, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FF6B6B', font: FB });
  T(gLap, -173, 166, 'Avg velocity = 0 ÷ 50 = **0 m/s!**', { size: 18, weight: 800, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });
  // Right panel: 300 m N + 400 m E = 500 m
  E('rect', { x: 10, y: -148, width: 326, height: 342, rx: 16, fill: 'rgba(255,255,255,0.05)', stroke: '#56D69B', 'stroke-width': 3 }, gLap);
  T(gLap, 173, -114, '300 m NORTH + 400 m EAST', { size: 20, weight: 800, anchor: 'middle', fill: '#56D69B' });
  // Right triangle
  E('line', { x1: 80, y1: 52, x2: 80, y2: -58, stroke: '#38BDF8', 'stroke-width': 6, 'stroke-linecap': 'round' }, gLap);
  E('line', { x1: 80, y1: -58, x2: 245, y2: -58, stroke: '#38BDF8', 'stroke-width': 6, 'stroke-linecap': 'round' }, gLap);
  arrow(gLap, 80, 52, 242, -55, { color: '#56D69B', width: 6, head: 16 });
  T(gLap, 46, 4, '300 m\nN', { size: 16, weight: 800, anchor: 'middle', fill: '#38BDF8', lh: 19 });
  T(gLap, 162, -70, '400 m E', { size: 17, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(gLap, 195, 22, '500 m', { size: 22, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(gLap, 173, 102, 'Distance = 300 + 400 = **700 m**', { size: 18, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#38BDF8', font: FB });
  T(gLap, 173, 134, 'Disp = √(300² + 400²)', { size: 18, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });
  T(gLap, 173, 166, 'Straight-line disp = **500 m**', { size: 18, weight: 800, anchor: 'middle', fill: '#F8FAFC', boldFill: '#56D69B', font: FB });

  // 4. Bespoke Circular Motion Rotating Velocity Vector Spinner (lines circle + circfix)
  const gCirc = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.rose, 'stroke-width': 4 }, gCirc);
  T(gCirc, 0, -180, 'CIRCULAR MOTION AT CONSTANT SPEED (5 m/s)', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('circle', { cx: -120, cy: 12, r: 108, fill: 'none', stroke: 'rgba(56,189,248,0.45)', 'stroke-width': 6, 'stroke-dasharray': '12 8' }, gCirc);
  E('circle', { cx: -120, cy: 12, r: 6, fill: '#94A3B8' }, gCirc);
  const orbG = G(gCirc);
  // Tangent velocity arrow attached to orb (points +Y in local frame, rotated with orbit)
  E('line', { x1: 0, y1: 0, x2: 0, y2: 74, stroke: '#FFE45C', 'stroke-width': 7, 'stroke-linecap': 'round' }, orbG);
  E('polygon', { points: '0,88 -12,64 12,64', fill: '#FFE45C' }, orbG);
  const inArr = G(orbG);
  E('line', { x1: 0, y1: 0, x2: -62, y2: 0, stroke: '#F06A8A', 'stroke-width': 5, 'stroke-linecap': 'round' }, inArr);
  E('polygon', { points: '-74,0 -54,-10 -54,10', fill: '#F06A8A' }, inArr);
  E('circle', { cx: 0, cy: 0, r: 16, fill: ball('#38BDF8', '#0284C7'), stroke: '#FFFFFF', 'stroke-width': 3 }, orbG);
  // Right info stack
  const cSpeedChip = chip(gCirc, 'Speed = 5 m/s (constant)', { size: 20, w: 286, fill: '#0C4A6E', stroke: '#38BDF8', sw: 2.5, color: '#FFFFFF' });
  tr(cSpeedChip, 178, -80);
  const cDirChip = chip(gCirc, 'Direction changes nonstop!', { size: 20, w: 286, fill: '#7F1D1D', stroke: '#FF6B6B', sw: 2.5, color: '#FFE45C' });
  tr(cDirChip, 178, -6);
  const cAccChip = chip(gCirc, 'VELOCITY CHANGES → ACCEL!', { size: 19, w: 286, fill: '#14532D', stroke: '#56D69B', sw: 3, color: '#56D69B' });
  tr(cAccChip, 178, 68);
  T(gCirc, 0, 180, 'Constant speed in a circle STILL means **ACCELERATING**!', { size: 22, weight: 800, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });

  // 5. Acceleration definition card
  const cAccel = sci11Card(d.fg,
    '**ACCELERATION = RATE OF CHANGE OF VELOCITY**\n• Formula: **a = (v − u) ÷ t**   (SI unit: **m/s²**)\n• **u** = initial velocity  ·  **v** = final velocity  ·  **t** = time\n• **Deceleration** = **negative acceleration** (slowing down!)',
    { w: 720, size: 25, tab: 'a = (v − u) ÷ t', tabCol: '#B45309', stroke: SCI11.gold, boldFill: '#FFE45C' });

  // 6. Acceleration worked examples
  const sEx1 = sci11Steps(d.fg, 'ACCELERATION & DECELERATION EXAMPLES', [
    ['CAR (u=0)', '0 → 20 m/s in 8 s: a = (20 − 0) ÷ 8 = **+2.5 m/s²**'],
    ['TRAIN', '30 → 10 m/s in 5 s: a = (10 − 30) ÷ 5 = **−4.0 m/s²**'],
    ['MEANING', 'Negative sign = **deceleration of 4.0 m/s²**'],
    ['TRAP ✗', 'Never forget to **subtract u** before dividing by t!'],
  ], { w: 730, stroke: SCI11.sky });

  // 7. Bespoke Vertical Toss Apex Diagram
  const gApex = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.gold, 'stroke-width': 4 }, gApex);
  T(gApex, 0, -168, 'BALL AT THE HIGHEST POINT (APEX) TRAP', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Arc trajectory
  E('path', { d: 'M-285,120 Q-205,-130 -125,120', fill: 'none', stroke: 'rgba(56,189,248,0.5)', 'stroke-width': 5, 'stroke-dasharray': '10 7' }, gApex);
  const apexBall = G(gApex);
  E('circle', { r: 22, fill: ball('#F59E0B', '#B45309'), stroke: '#FFFFFF', 'stroke-width': 3 }, apexBall);
  // Downward gravity vector on ball
  const gVec = G(apexBall);
  E('line', { x1: 0, y1: 24, x2: 0, y2: 102, stroke: '#EF4444', 'stroke-width': 8, 'stroke-linecap': 'round' }, gVec);
  E('polygon', { points: '0,118 -14,92 14,92', fill: '#EF4444' }, gVec);
  T(gVec, -22, 76, 'g = 10 m/s²', { size: 19, weight: 800, anchor: 'end', fill: '#FCA5A5' });
  // Right callout cards
  const topV = chip(gApex, 'Instantaneous speed v = 0 m/s', { size: 21, w: 330, fill: '#0C4A6E', stroke: '#38BDF8', sw: 3, color: '#FFFFFF' });
  tr(topV, 165, -62);
  const topA = chip(gApex, 'Acceleration = 10 m/s² DOWN!', { size: 21, w: 330, fill: '#7F1D1D', stroke: '#EF4444', sw: 3, color: '#FFE45C' });
  tr(topA, 165, 18);
  T(gApex, 165, 92, 'Gravity NEVER switches off\nat the top of the throw!', { size: 20, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB, lh: 26 });
  T(gApex, 0, 174, '**Zero speed** does NOT mean **zero acceleration**!', { size: 23, weight: 800, anchor: 'middle', fill: '#F8FAFC', boldFill: '#56D69B', font: FB });

  d.shot(0, { set: 'stage', cast: { joule: { x: 205, y: 475, s: 0.98, mood: 'happy' } } })
    .shot(at('dd') - 0.05, { set: 'room', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('lap') - 0.05, { set: 'stage', cast: { joule: { x: 205, y: 475, s: 0.98, mood: 'smug' } } })
    .shot(at('circle') - 0.05, { set: 'room', cast: { rohan: { x: 205, y: 495, s: 0.95, mood: 'smug' } } })
    .shot(at('circfix') - 0.05, { set: 'room', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'deadpan' } } })
    .shot(at('accel') - 0.05, { set: 'stage', cast: { joule: { x: 205, y: 475, s: 0.98, mood: 'happy' } } })
    .shot(at('ex1') - 0.05, { set: 'stage', cast: { rohan: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('apex') - 0.05, { conf: 'joule', cast: { joule: { x: 235, y: 435, s: 1.0, mood: 'smug' } } });

  d.pop(cSV, at('sv') + 0.06, end('sv') + 0.2, 780, 385);
  d.pop(gDD, at('dd') + 0.05, end('dd') + 0.2, 780, 385);
  d.pop(gLap, at('lap') + 0.05, end('lap') + 0.2, 780, 385);
  d.pop(gCirc, at('circle') + 0.05, end('circfix') + 0.2, 780, 385);
  d.pop(cAccel, at('accel') + 0.06, end('accel') + 0.2, 780, 375);
  d.pop(sEx1, at('ex1') + 0.05, end('ex1') + 0.2, 780, 385);
  d.pop(gApex, at('apex') + 0.05, end('apex') + 0.3, 785, 385);

  return t => {
    d.upd(t);
    if (t >= at('dd') && t <= end('dd') + 0.3) {
      const f = clamp((t - at('dd')) / Math.max(0.1, end('dd') - at('dd')));
      // Animate dot along quadratic-like curve
      const u = (f * 1.4) % 1;
      const px = lerp(-265, 255, u);
      const py = lerp(65, -95, u) - Math.sin(u * Math.PI * 2) * 58;
      attr(runDot, 'cx', px); attr(runDot, 'cy', py);
      dispArr.set(P(t, mid('dd', 0.25), 0.7, easeOut));
    }
    if (t >= at('lap') && t <= end('lap') + 0.3) {
      const ang = Math.PI / 2 + ((t - at('lap')) * 1.3) % TAU;
      attr(lapDot, 'cx', -173 + Math.cos(ang) * 66);
      attr(lapDot, 'cy', -16 + Math.sin(ang) * 66);
    }
    if (t >= at('circle') && t <= end('circfix') + 0.3) {
      const ang = ((t - at('circle')) * 1.45) % TAU;
      const ox = -120 + Math.cos(ang) * 108;
      const oy = 12 + Math.sin(ang) * 108;
      tr(orbG, ox, oy, 1, (ang * 180) / Math.PI);
      const showFix = P(t, at('circfix') + 0.05, 0.35, pop);
      op(inArr, showFix);
      op(cDirChip, showFix);
      op(cAccChip, P(t, mid('circfix', 0.35), 0.35, pop));
    }
    if (t >= at('ex1') && t <= end('ex1') + 0.3) {
      const f = clamp((t - at('ex1')) / Math.max(0.1, end('ex1') - at('ex1')));
      sEx1.step(1 + f * 3.6);
    }
    if (t >= at('apex') && t <= end('apex') + 0.3) {
      const p = clamp((t - at('apex')) / Math.max(0.1, end('apex') - at('apex')));
      // Ball rises smoothly and holds right near the apex
      const u = Math.min(0.5, p * 0.9);
      const bx = lerp(-285, -125, u);
      const by = 120 - 4 * u * (1 - u) * 180;
      tr(apexBall, bx, by);
      op(gVec, 0.75 + 0.25 * Math.sin(t * 7));
    }
  };
});
