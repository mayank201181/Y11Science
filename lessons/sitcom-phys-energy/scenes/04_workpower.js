/* Scene 4: Work done, power & efficiency maths.
   W = Fd Animated Crate Push + Lift -> Circular-Orbit Satellite 90 deg Zero-Work Trap ->
   Power P = W/t = E/t & P = Fv -> SHOWPIECE: Live Power-Watt Meter & SI Converter (500 W x 4 min = 240 s -> 120 kJ, 90%) ->
   Animated Crane Motor Rig (150 kg x 2.0 m / 500 W x 8 s = 75%) ->
   Reverse-Efficiency Pump Trap (30,000 / 0.60 = 50 kW, NEVER x 0.60 = 18 kW!). */
scene('workpower', S => {
  const { at, end, mid } = S;
  const d = sci11Director(S);

  d.add('room', sci11Room(d.bg));
  d.add('stage', sci11StageBg(d.bg));
  d.who('rohan'); d.who('dr_patel'); d.who('joule');

  // 1. Work Done W = F x d ('work')
  const workPanel = G(d.fg);
  E('rect', { x: -358, y: -215, width: 716, height: 430, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.gold, 'stroke-width': 4 }, workPanel);
  T(workPanel, 0, -168, 'WORK DONE:   W = F × d    (1 J = 1 N m)', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(workPanel, 0, -132, 'Force F (N) × distance d (m) IN THE DIRECTION OF THE FORCE', { size: 17.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  // Track & sliding crate
  E('line', { x1: -300, y1: 12, x2: 300, y2: 12, stroke: '#64748B', 'stroke-width': 4 }, workPanel);
  const crateG = G(workPanel);
  E('rect', { x: -42, y: -62, width: 84, height: 74, rx: 10, fill: '#B45309', stroke: '#FFE45C', 'stroke-width': 3 }, crateG);
  T(crateG, 0, -18, 'BOX', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  arrow(crateG, -112, -26, -46, -26, { color: '#38BDF8', width: 5 });
  T(crateG, -86, -42, '50 N', { size: 17, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  arrow(workPanel, -210, 36, 175, 36, { color: '#56D69B', width: 4 });
  T(workPanel, -18, 66, 'd = 6 m  →  W = 50 × 6 = 300 J!', { size: 22, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const liftChip = chip(workPanel, 'LIFTING STEADILY:  F = weight (mg)  →  W = mgh!', { size: 19, fill: '#0F2433', stroke: SCI11.gold, sw: 2.5, color: '#FFE45C' });
  tr(liftChip, 0, 146);

  // 2. Perpendicular Force = Zero Work ('perp')
  const perpPanel = G(d.fg);
  E('rect', { x: -358, y: -215, width: 716, height: 430, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: '#38BDF8', 'stroke-width': 4 }, perpPanel);
  T(perpPanel, 0, -168, 'DIRECTION TRAP — PERPENDICULAR FORCE DOES ZERO WORK!', { size: 20, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  // Orbit circle & Earth
  E('circle', { cx: -120, cy: 14, r: 122, fill: 'none', stroke: '#475569', 'stroke-width': 3, 'stroke-dasharray': '8 6' }, perpPanel);
  E('circle', { cx: -120, cy: 14, r: 44, fill: ball('#38BDF8', '#1D4ED8'), stroke: '#93C5FD', 'stroke-width': 3 }, perpPanel);
  T(perpPanel, -120, 20, 'Earth', { size: 17, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  // Satellite orbiting
  const satG = G(perpPanel);
  E('rect', { x: -14, y: -10, width: 28, height: 20, rx: 4, fill: '#FFE45C', stroke: '#0C1826', 'stroke-width': 2 }, satG);
  E('rect', { x: -32, y: -5, width: 16, height: 10, fill: '#38BDF8' }, satG);
  E('rect', { x: 16, y: -5, width: 16, height: 10, fill: '#38BDF8' }, satG);
  // Fixed top-point explanation arrows (at top of orbit: x=-120, y=-108)
  arrow(perpPanel, -120, -108, -120, -44, { color: '#FF6B6B', width: 5 });
  arrow(perpPanel, -120, -108, -32, -108, { color: '#56D69B', width: 5 });
  E('rect', { x: -120, y: -108, width: 16, height: 16, fill: 'none', stroke: '#FFE45C', 'stroke-width': 2.5 }, perpPanel);
  T(perpPanel, -158, -72, 'Gravity F', { size: 15, weight: 800, anchor: 'end', fill: '#FF6B6B' });
  T(perpPanel, -30, -122, 'Motion d (tangent)', { size: 15, weight: 800, anchor: 'middle', fill: '#56D69B' });
  // Right callout box
  E('rect', { x: 52, y: -96, width: 278, height: 224, rx: 16, fill: 'rgba(15,23,42,0.9)', stroke: '#FFE45C', 'stroke-width': 3 }, perpPanel);
  T(perpPanel, 191, -50, 'ANGLE = 90°', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(perpPanel, 191, -12, 'Force is at right angles', { size: 17, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });
  T(perpPanel, 191, 14, 'to displacement!', { size: 17, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });
  const zeroChip = chip(perpPanel, 'W = 0 J  (NO WORK)', { size: 19, fill: '#991B1B', stroke: '#FF6B6B', sw: 2.5, color: '#FFFFFF' });
  tr(zeroChip, 191, 76);

  // 3. Power P = W/t = E/t & P = Fv ('power')
  const powCard = sci11Card(d.fg,
    '**POWER = RATE OF ENERGY TRANSFER:**\n• **P = W ÷ t = E ÷ t**   (unit: **watt, W**; **1 W = 1 J/s**)\n• At constant force & speed: **P = F × v** (beyond 4PH1)\n\nExample: **800 N** driving force at steady **25 m/s**:\n**P = 800 × 25 = 20,000 W = 20 kW**!',
    { w: 712, size: 23.5, tab: 'POWER (WATTS)', tabCol: '#B45309', stroke: SCI11.gold, boldFill: '#FFE45C' });

  // 4. SHOWPIECE: Live Power-Watt Meter & SI Unit Converter ('heater')
  const heatPanel = G(d.fg);
  E('rect', { x: -358, y: -236, width: 716, height: 472, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: '#EF4444', 'stroke-width': 4 }, heatPanel);
  T(heatPanel, 0, -196, 'POWER-WATT METER & SI ALARM:  500 W FOR 4.0 MIN', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Top-left: Analog Watt-Meter Gauge (500 W)
  const gauge = G(heatPanel); tr(gauge, -205, -62);
  E('path', { d: 'M-92,30 A92,92 0 1 1 92,30', fill: 'none', stroke: '#334155', 'stroke-width': 16, 'stroke-linecap': 'round' }, gauge);
  E('path', { d: 'M-92,30 A92,92 0 0 1 48,-48', fill: 'none', stroke: '#F5B731', 'stroke-width': 16, 'stroke-linecap': 'round' }, gauge);
  const needle = E('line', { x1: 0, y1: 12, x2: 0, y2: -62, stroke: '#FF6B6B', 'stroke-width': 5, 'stroke-linecap': 'round' }, gauge);
  E('circle', { cx: 0, cy: 12, r: 10, fill: '#FFFFFF' }, gauge);
  T(gauge, 0, 52, '500 W = 500 J/s', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Top-right: Minutes -> Seconds SI Trap
  E('rect', { x: -56, y: -158, width: 386, height: 162, rx: 16, fill: 'rgba(255,255,255,0.06)', stroke: '#38BDF8', 'stroke-width': 2.5 }, heatPanel);
  T(heatPanel, 137, -124, 'STEP 1: CONVERT TIME TO SECONDS!', { size: 16.5, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(heatPanel, 137, -86, '✗ 500 × 4 = 2,000 J (MINUTES!)', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  const minStrike = strike(heatPanel, -10, -92, 284, '#EF4444');
  T(heatPanel, 137, -42, '✓  t = 4.0 × 60 = 240 s', { size: 21, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(heatPanel, 137, -10, 'E = 500 × 240 = 120,000 J (120 kJ)', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Bottom bar: Useful vs Wasted -> 90% Efficiency
  const heatAudit = G(heatPanel);
  E('rect', { x: -328, y: 36, width: 656, height: 172, rx: 16, fill: 'rgba(20,83,45,0.48)', stroke: '#56D69B', 'stroke-width': 3 }, heatAudit);
  T(heatAudit, 0, 74, 'IF 12,000 J IS WASTED TO SURROUNDINGS:', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(heatAudit, 0, 112, 'Useful energy = 120,000 − 12,000 = 108,000 J', { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  const eff90 = chip(heatAudit, 'Efficiency = (108,000 ÷ 120,000) × 100% = 90%!', { size: 20, fill: '#14532D', stroke: '#56D69B', sw: 3, color: '#FFFFFF' });
  tr(eff90, 0, 166);

  // 5. Animated Crane Motor Rig ('crane')
  const cranePanel = G(d.fg);
  E('rect', { x: -358, y: -230, width: 716, height: 460, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.gold, 'stroke-width': 4 }, cranePanel);
  T(cranePanel, 0, -188, 'CRANE MOTOR CLASSIC:  500 W · 8 s · 150 kg · 2.0 m', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Crane beam on left
  E('rect', { x: -316, y: -144, width: 196, height: 18, rx: 4, fill: '#F59E0B', stroke: '#0C1826', 'stroke-width': 2.5 }, cranePanel);
  E('rect', { x: -306, y: -126, width: 18, height: 314, fill: '#B45309' }, cranePanel);
  const cable = E('line', { x1: -180, y1: -126, x2: -180, y2: 110, stroke: '#CBD5E1', 'stroke-width': 4 }, cranePanel);
  const loadG = G(cranePanel);
  E('rect', { x: -46, y: 0, width: 92, height: 64, rx: 8, fill: '#0284C7', stroke: '#BAE6FD', 'stroke-width': 3 }, loadG);
  T(loadG, 0, 39, '150 kg', { size: 20, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  E('line', { x1: -326, y1: 188, x2: -88, y2: 188, stroke: '#64748B', 'stroke-width': 4 }, cranePanel);
  T(cranePanel, -104, 52, 'h = 2.0 m', { size: 16, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // 3 Calculation Cards on right
  const crSteps = [
    ['1. USEFUL OUTPUT (GPE)', 'mgh = 150 × 10 × 2.0 = 3,000 J', '#34D399'],
    ['2. TOTAL INPUT (E = Pt)', '500 W × 8 s = 4,000 J', '#38BDF8'],
    ['3. EFFICIENCY & WASTE', '(3,000 ÷ 4,000) × 100% = 75% (1 kJ heat)', '#FFE45C'],
  ].map(([h, b, col], i) => {
    const cg = G(cranePanel); tr(cg, 140, -96 + i * 106);
    E('rect', { x: -194, y: -40, width: 388, height: 84, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.5 }, cg);
    T(cg, -176, -10, h, { size: 16.5, weight: 800, fill: col });
    T(cg, -176, 22, b, { size: 15.5, weight: 800, fill: '#FFFFFF', font: FB });
    return cg;
  });

  // 6. Reverse-Efficiency Pump Trap ('pump')
  const pumpPanel = G(d.fg);
  E('rect', { x: -358, y: -218, width: 716, height: 436, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: '#EF4444', 'stroke-width': 4 }, pumpPanel);
  T(pumpPanel, 0, -172, 'REVERSE-EFFICIENCY TRAP — WATER PUMP (60%)', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(pumpPanel, 0, -132, 'Raises 200 kg/s up 15 m  →  Useful P = 200 × 10 × 15 = 30,000 W (30 kW)', { size: 17.5, weight: 700, anchor: 'middle', fill: '#38BDF8', font: FB });
  E('rect', { x: -328, y: -96, width: 304, height: 190, rx: 16, fill: 'rgba(127,29,29,0.52)', stroke: '#EF4444', 'stroke-width': 3 }, pumpPanel);
  T(pumpPanel, -176, -54, '✗ MULTIPLYING TRAP', { size: 19, weight: 800, anchor: 'middle', fill: '#FF6B6B' });
  T(pumpPanel, -176, -8, '30,000 × 0.60', { size: 22, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(pumpPanel, -176, 30, '= 18,000 W', { size: 26, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(pumpPanel, -176, 68, 'Smaller than useful?! IMPOSSIBLE!', { size: 15, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  const pumpStrike = strike(pumpPanel, -296, 12, -56, '#EF4444');
  E('rect', { x: 24, y: -96, width: 304, height: 190, rx: 16, fill: 'rgba(20,83,45,0.68)', stroke: '#56D69B', 'stroke-width': 3.5 }, pumpPanel);
  T(pumpPanel, 176, -54, '✓ DIVIDE BY DECIMAL', { size: 19, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(pumpPanel, 176, -8, 'P_in = 30,000 ÷ 0.60', { size: 21, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(pumpPanel, 176, 30, '= 50,000 W (50 kW)', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(pumpPanel, 176, 68, 'Total input MUST exceed useful!', { size: 15.5, weight: 700, anchor: 'middle', fill: '#A7F3D0', font: FB });
  const pRule = chip(pumpPanel, 'SANITY CHECK:  TOTAL INPUT > USEFUL OUTPUT ALWAYS!', { size: 18.5, fill: '#0F2433', stroke: SCI11.gold, sw: 2.5, color: '#FFE45C' });
  tr(pRule, 0, 148);

  d.shot(0, { set: 'stage', cast: { joule: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('perp') - 0.05, { set: 'stage', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'deadpan' } } })
    .shot(at('power') - 0.05, { set: 'room', cast: { joule: { x: 205, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('heater') - 0.05, { conf: 'rohan', cast: { rohan: { x: 240, y: 455, s: 1.0, mood: 'shock' } } })
    .shot(at('crane') - 0.05, { set: 'stage', cast: { joule: { x: 205, y: 470, s: 0.98, mood: 'happy' } } })
    .shot(at('pump') - 0.05, { conf: 'dr_patel', cast: { dr_patel: { x: 240, y: 455, s: 1.0, mood: 'deadpan' } } });

  d.pop(workPanel, at('work') + 0.05, end('work') + 0.2, 780, 375);
  d.pop(perpPanel, at('perp') + 0.05, end('perp') + 0.2, 780, 375);
  d.pop(powCard, at('power') + 0.06, end('power') + 0.2, 780, 365);
  d.pop(heatPanel, at('heater') + 0.05, end('heater') + 0.25, 785, 382);
  d.pop(cranePanel, at('crane') + 0.05, end('crane') + 0.2, 780, 380);
  d.pop(pumpPanel, at('pump') + 0.05, end('pump') + 0.3, 785, 378);

  return t => {
    d.upd(t);
    if (t >= at('work') - 0.05 && t <= end('work') + 0.3) {
      const p = P(t, at('work') + 0.3, 3.0, ease);
      tr(crateG, lerp(-165, 165, p), 12);
    }
    if (t >= at('perp') - 0.05 && t <= end('perp') + 0.3) {
      const ang = -Math.PI / 2 + (t - at('perp')) * 0.9;
      tr(satG, -120 + Math.cos(ang) * 122, 14 + Math.sin(ang) * 122, 1, ang * 180 / Math.PI + 90);
    }
    if (t >= at('heater') - 0.05 && t <= end('heater') + 0.3) {
      const deg = lerp(-125, 58, P(t, at('heater') + 0.15, 0.9, easeOut)) + Math.sin(t * 7) * 2.5;
      needle.setAttribute('transform', `rotate(${deg.toFixed(1)} 0 12)`);
      minStrike.set(P(t, mid('heater', 0.25), 0.4, easeOut));
      op(heatAudit, P(t, mid('heater', 0.52), 0.4, pop));
    }
    if (t >= at('crane') - 0.05 && t <= end('crane') + 0.3) {
      const p = P(t, at('crane') + 0.3, 3.6, ease);
      const yTop = lerp(118, -46, p);
      attr(cable, 'y2', yTop);
      tr(loadG, -180, yTop);
      crSteps.forEach((c, i) => op(c, P(t, at('crane') + 0.2 + i * 1.8, 0.45, pop)));
    }
    if (t >= at('pump') && t <= end('pump') + 0.35) {
      pumpStrike.set(P(t, mid('pump', 0.55), 0.45, easeOut));
    }
  };
});
