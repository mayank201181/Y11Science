/* Scene 3: Equations of motion (SUVAT). Bespoke 5-Symbol SUVAT Rack (constant a only!), Equation
   Picker table, Worked Example 1 (v² = u² + 2as -> a = 3.0 m/s²), Animated v² = u² + 2as Braking
   Dashboard (30 m/s to rest at -5 m/s² -> s = 90 m), Worked Example 3 (s = ut + ½at² -> 400 m),
   and Stopping Distance Split Bar (Thinking vs Braking vs Speed). */
scene('suvat', S => {
  const { at, end, mid } = S;
  const d = sci11Director(S);

  d.add('stage', sci11StageBg(d.bg));
  d.add('room', sci11Room(d.bg));
  d.who('rohan'); d.who('dr_patel'); d.who('joule'); d.who('cell');

  // 1. Bespoke SUVAT 5-Symbol Rack
  const gRack = G(d.fg);
  E('rect', { x: -360, y: -220, width: 720, height: 440, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.gold, 'stroke-width': 4 }, gRack);
  T(gRack, 0, -174, 'THE FIVE SUVAT QUANTITIES (SI UNITS)', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const ruleChip = chip(gRack, 'APPLY ONLY WHEN ACCELERATION IS CONSTANT!', { size: 20, fill: '#7F1D1D', stroke: '#EF4444', sw: 2.5, color: '#FFE45C' });
  tr(ruleChip, 0, -118);
  const tiles = [
    ['s', 'displacement', 'm', -260, '#38BDF8'],
    ['u', 'initial v', 'm/s', -130, '#56D69B'],
    ['v', 'final v', 'm/s', 0, '#FFE45C'],
    ['a', 'acceleration', 'm/s²', 130, '#F06A8A'],
    ['t', 'time', 's', 260, '#A78BFA'],
  ];
  const tileGs = tiles.map(([sym, lbl, unit, cx, col]) => {
    const tg = G(gRack); tr(tg, cx, 8);
    E('rect', { x: -56, y: -74, width: 112, height: 148, rx: 16, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 3.5 }, tg);
    T(tg, 0, -14, sym, { size: 52, weight: 800, anchor: 'middle', fill: col });
    T(tg, 0, 22, lbl, { size: 15, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
    T(tg, 0, 52, unit, { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    return { tg, cx };
  });
  const kw1 = chip(gRack, '"Starts from rest" → u = 0', { size: 20, fill: '#0C4A6E', stroke: '#38BDF8', sw: 2.5, color: '#FFFFFF' });
  tr(kw1, -172, 146);
  const kw2 = chip(gRack, '"Comes to rest" → v = 0', { size: 20, fill: '#14532D', stroke: '#56D69B', sw: 2.5, color: '#FFFFFF' });
  tr(kw2, 172, 146);

  // 2. Equation Picker
  const sPick = sci11Steps(d.fg, 'PICK THE EQUATION MISSING THE UNUSED LETTER', [
    ['NO s', '**v = u + at**'],
    ['NO a', '**s = ½(u + v) × t**  (average velocity × time)'],
    ['NO t', '**v² = u² + 2as**  (Edexcel: speed² form!)'],
    ['NO v', '**s = ut + ½at²**  (beyond 4PH1)'],
  ], { w: 730, stroke: SCI11.accent });

  // 3. Worked Example 1 (8 -> 20 m/s over 56 m -> a = 3.0 m/s²)
  const sEx1 = sci11Steps(d.fg, 'WORKED EXAMPLE 1: NO TIME GIVEN (v² = u² + 2as)', [
    ['GIVEN', 'u = **8 m/s**, v = **20 m/s**, s = **56 m** (no t!)'],
    ['SUBST', '20² = 8² + 2 × a × 56  →  **400 = 64 + 112a**'],
    ['REARR', '400 − 64 = **336 = 112a**'],
    ['SOLVE', 'a = 336 ÷ 112 = **3.0 m/s²**'],
  ], { w: 730, stroke: SCI11.gold });

  // 4. Bespoke Animated v² = u² + 2as Braking Dashboard (30 m/s -> 0 at -5 m/s² -> 90 m)
  const gBrake = G(d.fg);
  E('rect', { x: -365, y: -230, width: 730, height: 460, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.rose, 'stroke-width': 4 }, gBrake);
  T(gBrake, 0, -186, 'BRAKING DASHBOARD: v² = u² + 2as', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Animated road strip across top
  E('rect', { x: -330, y: -152, width: 660, height: 82, rx: 14, fill: '#1E293B', stroke: '#475569', 'stroke-width': 2.5 }, gBrake);
  E('line', { x1: -315, y1: -111, x2: 315, y2: -111, stroke: '#94A3B8', 'stroke-width': 3, 'stroke-dasharray': '16 14' }, gBrake);
  const skidBar = E('rect', { x: -290, y: -120, width: 10, height: 18, rx: 4, fill: 'rgba(239,68,68,0.55)' }, gBrake);
  // Car graphic
  const carG = G(gBrake);
  E('rect', { x: -38, y: -24, width: 76, height: 28, rx: 8, fill: '#38BDF8', stroke: '#FFFFFF', 'stroke-width': 2.5 }, carG);
  E('path', { d: 'M-22,-24 L-12,-40 L18,-40 L26,-24 Z', fill: '#0284C7', stroke: '#FFFFFF', 'stroke-width': 2 }, carG);
  E('circle', { cx: -20, cy: 6, r: 9, fill: '#0F172A', stroke: '#CBD5E1', 'stroke-width': 2.5 }, carG);
  E('circle', { cx: 20, cy: 6, r: 9, fill: '#0F172A', stroke: '#CBD5E1', 'stroke-width': 2.5 }, carG);
  tr(carG, -270, -108);
  const stopFlag = T(gBrake, 265, -80, 'STOP: s = 90 m', { size: 17, weight: 800, anchor: 'end', fill: '#56D69B' });
  // Left live speedometer gauge
  E('rect', { x: -330, y: -46, width: 240, height: 240, rx: 18, fill: 'rgba(255,255,255,0.05)', stroke: '#38BDF8', 'stroke-width': 3 }, gBrake);
  T(gBrake, -210, -14, 'LIVE SPEED', { size: 18, weight: 800, anchor: 'middle', fill: '#94A3B8', font: FB });
  const spdNum = T(gBrake, -210, 56, '30 m/s', { size: 46, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  const decChip = chip(gBrake, 'a = −5 m/s²', { size: 22, w: 186, fill: '#7F1D1D', stroke: '#EF4444', sw: 2.5, color: '#FFE45C' });
  tr(decChip, -210, 122);
  T(gBrake, -210, 174, 'Deceleration = NEGATIVE a!', { size: 15, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });
  // Right equation working panel
  E('rect', { x: -66, y: -46, width: 396, height: 240, rx: 18, fill: 'rgba(255,255,255,0.05)', stroke: '#FFE45C', 'stroke-width': 3 }, gBrake);
  const bRows = [
    T(gBrake, -42, -4, 'u = 30 m/s,  v = 0,  a = −5 m/s²', { size: 20, weight: 700, fill: '#E2E8F0', font: FB }),
    T(gBrake, -42, 42, '0² = 30² + 2(−5)s', { size: 24, weight: 800, fill: '#FFE45C' }),
    T(gBrake, -42, 88, '0 = 900 − 10s   →   10s = 900', { size: 22, weight: 800, fill: '#FFFFFF' }),
    T(gBrake, -42, 146, 'Braking distance  s = **90 m**', { size: 26, weight: 800, fill: '#56D69B', boldFill: '#56D69B' }),
  ];

  // 5. Worked Example 3 (Train from rest: s = ut + ½at² = 400 m)
  const sTrain = sci11Steps(d.fg, 'EXAMPLE 3 (beyond 4PH1): USING s = ut + ½at²', [
    ['GIVEN', 'u = **0 m/s**, a = **0.5 m/s²**, t = **40 s**'],
    ['SUBST', 's = 0 + ½ × 0.5 × **40²**  (square t!)'],
    ['EVAL', 's = 0.25 × **1,600** = **400 m**'],
  ], { w: 720, stroke: SCI11.emerald });

  // 6. Bespoke Stopping Distance Split Bar (Thinking + Braking)
  const gStop = G(d.fg);
  E('rect', { x: -360, y: -220, width: 720, height: 440, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.emerald, 'stroke-width': 4 }, gStop);
  T(gStop, 0, -174, 'STOPPING DISTANCE = THINKING + BRAKING', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Split visual bar
  const thBar = E('rect', { x: -320, y: -134, width: 220, height: 64, rx: 12, fill: '#0284C7', stroke: '#7DD3FC', 'stroke-width': 3 }, gStop);
  T(gStop, -210, -96, 'THINKING (linear in v)', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  const brBar = E('rect', { x: -90, y: -134, width: 410, height: 64, rx: 12, fill: '#EA580C', stroke: '#FDBA74', 'stroke-width': 3 }, gStop);
  T(gStop, 115, -96, 'BRAKING (grows as v² via v²=u²+2as)', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  // 3 factor rows
  const fRows = [
    ['TIREDNESS', 'Longer reaction time → **THINKING ONLY**', '#38BDF8', -16],
    ['ICE / TYRES / MASS', 'Less grip / more KE → **BRAKING ONLY**', '#FB923C', 60],
    ['HIGHER SPEED', 'Raises **BOTH** (thinking ~ v, braking ~ v²!)', '#FFE45C', 136],
  ];
  fRows.forEach(([tag, desc, col, cy]) => {
    E('rect', { x: -320, y: cy - 26, width: 220, height: 52, rx: 10, fill: 'rgba(255,255,255,0.08)', stroke: col, 'stroke-width': 2.5 }, gStop);
    T(gStop, -210, cy + 7, tag, { size: 17, weight: 800, anchor: 'middle', fill: col });
    T(gStop, -82, cy + 7, desc, { size: 20, weight: 700, fill: '#F8FAFC', boldFill: col, font: FB });
  });

  d.shot(0, { set: 'stage', cast: { joule: { x: 205, y: 475, s: 0.98, mood: 'happy' } } })
    .shot(at('pick') - 0.05, { set: 'room', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('ex1') - 0.05, { set: 'stage', cast: { joule: { x: 205, y: 475, s: 0.98, mood: 'smug' } } })
    .shot(at('brake') - 0.05, { set: 'stage', cast: { rohan: { x: 200, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('train') - 0.05, { set: 'room', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'deadpan' } } })
    .shot(at('stop') - 0.05, { set: 'stage', cast: { cell: { x: 205, y: 475, s: 0.98, mood: 'happy' } } });

  d.pop(gRack, at('intro') + 0.05, end('intro') + 0.2, 780, 385);
  d.pop(sPick, at('pick') + 0.05, end('pick') + 0.2, 780, 385);
  d.pop(sEx1, at('ex1') + 0.05, end('ex1') + 0.2, 780, 385);
  d.pop(gBrake, at('brake') + 0.05, end('brake') + 0.2, 785, 385);
  d.pop(sTrain, at('train') + 0.05, end('train') + 0.2, 780, 380);
  d.pop(gStop, at('stop') + 0.05, end('stop') + 0.3, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('intro') && t <= end('intro') + 0.3) {
      const f = clamp((t - at('intro')) / Math.max(0.1, end('intro') - at('intro')));
      tileGs.forEach(({ tg, cx }, i) => {
        const s = 1 + 0.06 * Math.max(0, Math.sin(t * 4 - i * 0.8));
        tr(tg, cx, 8, s);
      });
      op(kw1, P(t, mid('intro', 0.65), 0.3, pop));
      op(kw2, P(t, mid('intro', 0.78), 0.3, pop));
    }
    if (t >= at('pick') && t <= end('pick') + 0.3) {
      const f = clamp((t - at('pick')) / Math.max(0.1, end('pick') - at('pick')));
      sPick.step(1 + f * 3.6);
    }
    if (t >= at('ex1') && t <= end('ex1') + 0.3) {
      const f = clamp((t - at('ex1')) / Math.max(0.1, end('ex1') - at('ex1')));
      sEx1.step(1 + f * 3.6);
    }
    if (t >= at('brake') && t <= end('brake') + 0.3) {
      const f = clamp((t - at('brake')) / Math.max(0.1, end('brake') - at('brake')));
      // Uniform deceleration kinematics: position = 2*p - p^2, velocity = 30*(1 - p)
      const p = clamp(f * 1.25);
      const distFrac = 2 * p - p * p;
      const cx = lerp(-270, 230, distFrac);
      tr(carG, cx, -108);
      attr(skidBar, 'width', Math.max(8, cx - (-290)));
      const spd = Math.round(30 * (1 - p));
      setText(spdNum, `${spd} m/s`);
      op(stopFlag, P(t, mid('brake', 0.72), 0.3, linear));
      bRows.forEach((r, i) => op(r, P(t, at('brake') + i * (end('brake') - at('brake')) * 0.22, 0.3, linear)));
    }
    if (t >= at('train') && t <= end('train') + 0.3) {
      const f = clamp((t - at('train')) / Math.max(0.1, end('train') - at('train')));
      sTrain.step(1 + f * 2.8);
    }
    if (t >= at('stop') && t <= end('stop') + 0.3) {
      const pulse = 1 + 0.03 * Math.sin(t * 5);
      attr(thBar, 'opacity', 0.85 + 0.15 * Math.sin(t * 4));
      attr(brBar, 'opacity', 0.85 + 0.15 * Math.cos(t * 4));
    }
  };
});
