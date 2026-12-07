/* Scene 3: GPE, kinetic energy & free fall.
   GPE = mgh Worked Lift -> KE = 1/2 mv^2 & Double-Speed = 4x KE ->
   Speed-Squared Trap Board (3 kg @ 4 m/s = 24 J!) -> Car Braking Thermal Audit (200,000 J) ->
   SHOWPIECE: Animated Rollercoaster / Drop Track + Live GPE <-> KE Bar-Swap Meter (m cancels -> v = sqrt(2gh)!) ->
   Skier (28,000 J -> 28.3 m/s) & Pendulum (1 J -> 2 m/s) -> Real Rollercoaster with Friction (150,000 - 30,000 = 120,000 J). */
scene('gpeke', S => {
  const { at, end, mid } = S;
  const d = sci11Director(S);

  d.add('room', sci11Room(d.bg));
  d.add('stage', sci11StageBg(d.bg));
  d.who('rohan'); d.who('dr_patel'); d.who('joule'); d.who('mole');

  // 1. GPE = mgh ('gpe')
  const gpeCard = sci11Card(d.fg,
    '**GRAVITATIONAL POTENTIAL ENERGY:**\n**ΔGPE = m × g × Δh**   (in **joules, J**)\n• **m** = mass (**kg**)  ·  **g = 10 N/kg** (IGCSE)  ·  **Δh** = height (**m**)\n\nWorked lift: **1.5 kg** book raised **2 m** → **1.5 × 10 × 2 = 30 J**!',
    { w: 710, size: 24, tab: 'ΔGPE = mgh', tabCol: '#B45309', stroke: SCI11.gold, boldFill: '#FFE45C' });

  // 2. KE = 1/2 mv^2 & Doubling v = 4x KE ('ke')
  const kePanel = G(d.fg);
  E('rect', { x: -358, y: -210, width: 716, height: 420, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.emerald, 'stroke-width': 4 }, kePanel);
  T(kePanel, 0, -162, 'KINETIC ENERGY:   Ek = ½ × m × v²', { size: 28, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(kePanel, 0, -124, 'm in kg   ·   v in m/s   ·   Ek in joules (J)', { size: 19, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  const onlyV = chip(kePanel, 'ONLY v IS SQUARED — NEVER (½mv)²!', { size: 20, fill: '#991B1B', stroke: '#FF6B6B', sw: 3, color: '#FFFFFF' });
  tr(onlyV, 0, -68);
  // Visual 1x vs 4x bars
  T(kePanel, -295, 16, 'Speed  v :', { size: 20, weight: 800, fill: '#38BDF8' });
  const b1 = E('rect', { x: -160, y: -6, width: 115, height: 34, rx: 8, fill: '#38BDF8' }, kePanel);
  T(kePanel, -30, 18, '1 × Ek', { size: 20, weight: 800, fill: '#FFFFFF' });
  T(kePanel, -295, 86, 'Speed 2v :', { size: 20, weight: 800, fill: '#FFE45C' });
  const b4 = E('rect', { x: -160, y: 64, width: 460, height: 34, rx: 8, fill: '#56D69B' }, kePanel);
  T(kePanel, 70, 88, '4 × Ek   (2² = 4!)', { size: 21, weight: 800, anchor: 'middle', fill: '#0C1826' });
  T(kePanel, 0, 158, 'Doubling speed QUADRUPLES kinetic energy!', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // 3. Speed-Squared Trap Board ('ketrap')
  const trapPanel = G(d.fg);
  E('rect', { x: -358, y: -222, width: 716, height: 444, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: '#EF4444', 'stroke-width': 4 }, trapPanel);
  T(trapPanel, 0, -176, 'SPEED-SQUARED TRAP:  3 kg BALL AT 4 m/s', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const wrongs = [
    [-228, '6 J', '½ × 3 × 4 (no v²!)'],
    [0, '36 J', '(½ × 3 × 4)² ✗'],
    [228, '48 J', '3 × 4² (no ½!)'],
  ];
  const wStrikes = wrongs.map(([cx, val, why]) => {
    E('rect', { x: cx - 102, y: -138, width: 204, height: 126, rx: 14, fill: 'rgba(127,29,29,0.52)', stroke: '#EF4444', 'stroke-width': 2.5 }, trapPanel);
    T(trapPanel, cx, -100, '✗ WRONG', { size: 16, weight: 800, anchor: 'middle', fill: '#FF6B6B' });
    T(trapPanel, cx, -60, val, { size: 34, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
    T(trapPanel, cx, -26, why, { size: 15, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
    return strike(trapPanel, cx - 72, -70, cx + 72, '#EF4444');
  });
  const rightBox = G(trapPanel);
  E('rect', { x: -328, y: 18, width: 656, height: 168, rx: 18, fill: 'rgba(20,83,45,0.72)', stroke: '#56D69B', 'stroke-width': 4 }, rightBox);
  tr(tick(rightBox, 20, '#56D69B'), -272, 102);
  T(rightBox, -220, 66, '✓ SQUARE v FIRST:', { size: 20, weight: 800, fill: '#56D69B' });
  T(rightBox, -220, 108, 'Ek = ½ × 3 × 4² = ½ × 3 × 16 = 24 J', { size: 27, weight: 800, fill: '#FFFFFF' });
  T(rightBox, -220, 148, 'Always check: did I square v AND include ½?', { size: 18, weight: 700, fill: '#FFE45C', font: FB });

  // 4. Car Braking Audit ('brake')
  const brakeCard = sci11Card(d.fg,
    '**BRAKING ENERGY AUDIT (1,000 kg CAR AT 20 m/s):**\n• **Ek = ½ × 1,000 × 20²**\n• **20² = 400** → **½ × 1,000 × 400 = 200,000 J (200 kJ)**\n• Brakes do work against friction → **200,000 J** transferred to the **thermal store** of the brakes!',
    { w: 710, size: 23, tab: 'STOPPING MATHS', tabCol: '#6D28D9', stroke: SCI11.violet, boldFill: '#FFE45C' });

  // 5. SHOWPIECE: Animated Rollercoaster / Drop Track + Live GPE <-> KE Bar-Swap Meter ('coaster')
  const swapPanel = G(d.fg);
  E('rect', { x: -358, y: -236, width: 716, height: 472, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.gold, 'stroke-width': 4 }, swapPanel);
  T(swapPanel, 0, -196, 'FREE FALL GPE ↔ KE BAR-SWAP  (2 kg DROPPED 5 m)', { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left side: Rollercoaster / Drop curve from (x=-310, y=-140) down to (x=-35, y=+40)
  E('path', { d: 'M-315,-140 C-215,-140 -195,40 -35,40', fill: 'none', stroke: '#94A3B8', 'stroke-width': 7, 'stroke-linecap': 'round' }, swapPanel);
  E('line', { x1: -325, y1: 56, x2: -20, y2: 56, stroke: '#475569', 'stroke-width': 3 }, swapPanel);
  // Height brace h = 5 m
  E('line', { x1: -322, y1: -140, x2: -322, y2: 40, stroke: '#FBBF24', 'stroke-width': 2.5, 'stroke-dasharray': '5 4' }, swapPanel);
  T(swapPanel, -310, -45, 'h = 5 m', { size: 15.5, weight: 800, fill: '#FBBF24' });
  const dropBall = E('circle', { cx: -305, cy: -140, r: 17, fill: ball('#FFE45C', '#B45309'), stroke: '#FFFFFF', 'stroke-width': 2.5 }, swapPanel);
  const ballSpeedLbl = T(swapPanel, -170, 86, 'v = 0.0 m/s', { size: 20, weight: 800, anchor: 'middle', fill: '#34D399' });

  // Right side: Live Vertical GPE, KE, Total Bars
  const gpeBar = meter(swapPanel, { w: 68, h: 176, vertical: true, color: '#FBBF24', label: 'GPE', labelSize: 18, labelFill: '#FBBF24' });
  tr(gpeBar, 38, -142);
  const keBar = meter(swapPanel, { w: 68, h: 176, vertical: true, color: '#34D399', label: 'KE', labelSize: 18, labelFill: '#34D399' });
  tr(keBar, 134, -142);
  const totBar = meter(swapPanel, { w: 68, h: 176, vertical: true, color: '#38BDF8', label: 'TOTAL', labelSize: 18, labelFill: '#38BDF8' });
  tr(totBar, 230, -142);
  totBar.set(1);
  const gpeValLbl = T(swapPanel, 72, -152, '100 J', { size: 17, weight: 800, anchor: 'middle', fill: '#FBBF24' });
  const keValLbl = T(swapPanel, 168, -152, '0 J', { size: 17, weight: 800, anchor: 'middle', fill: '#34D399' });
  T(swapPanel, 264, -152, '100 J', { size: 17, weight: 800, anchor: 'middle', fill: '#38BDF8' });

  // Bottom cancellation box: mgh = 1/2 mv^2 with exact red slashes cancelling both m letters!
  const cancelBox = G(swapPanel);
  E('rect', { x: -332, y: 108, width: 664, height: 106, rx: 16, fill: 'rgba(15,23,42,0.92)', stroke: '#38BDF8', 'stroke-width': 3 }, cancelBox);
  T(cancelBox, -280, 150, 'm', { size: 28, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(cancelBox, -206, 150, 'g h  =  ½', { size: 26, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(cancelBox, -134, 150, 'm', { size: 28, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(cancelBox, -98, 150, 'v²', { size: 26, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  const slash1 = strike(cancelBox, -296, 142, -264, '#EF4444');
  const slash2 = strike(cancelBox, -150, 142, -118, '#EF4444');
  T(cancelBox, -188, 188, 'MASS m CANCELS!', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FF6B6B' });
  const sqrtFormula = G(cancelBox);
  T(sqrtFormula, 140, 150, 'v = √(2gh) = √(2×10×5)', { size: 21, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(sqrtFormula, 140, 186, 'v = √100 = 10 m/s!', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // 6. Skier & Pendulum ('skier')
  const skierComp = sci11Compare(d.fg,
    { title: '70 kg SKIER · 40 m SLOPE', col: '#38BDF8', body: '**GPE** = 70 × 10 × 40\n= **28,000 J (28 kJ)**\n\nNo friction → **KE = 28,000 J**\n**v = √(2×10×40) = √800**\n**≈ 28.3 m/s**!' },
    { title: '0.5 kg PENDULUM · 0.2 m', col: '#56D69B', body: '**GPE** = 0.5 × 10 × 0.2\n= **1.0 J**\n\nAt lowest point → **KE = 1.0 J**\n**v = √(2×10×0.2) = √4**\n**= 2.0 m/s**!' },
    { w: 724 });

  // 7. Real Rollercoaster with Friction ('friction')
  const fricCard = sci11Card(d.fg,
    '**WITH FRICTION — 500 kg COASTER DROPPING 30 m:**\n• **GPE lost** = 500 × 10 × 30 = **150,000 J**\n• Friction dissipates **30,000 J** to thermal store\n• **KE at bottom** = 150,000 − 30,000 = **120,000 J**\n• Check: **120,000 + 30,000 = 150,000 J** — total energy CONSERVED!',
    { w: 715, size: 22.5, tab: 'REAL-WORLD AUDIT', tabCol: '#0F766E', stroke: SCI11.accent, boldFill: '#FFE45C' });

  d.shot(0, { set: 'stage', cast: { joule: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('ke') - 0.05, { set: 'stage', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('ketrap') - 0.05, { conf: 'rohan', cast: { rohan: { x: 240, y: 455, s: 1.0, mood: 'shock' } } })
    .shot(at('brake') - 0.05, { set: 'room', cast: { mole: { x: 205, y: 475, s: 0.96, mood: 'smug' } } })
    .shot(at('coaster') - 0.05, { set: 'stage', cast: { joule: { x: 205, y: 470, s: 0.98, mood: 'smug' } } })
    .shot(at('skier') - 0.05, { set: 'stage', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('friction') - 0.05, { conf: 'joule', cast: { joule: { x: 240, y: 440, s: 1.0, mood: 'happy' } } });

  d.pop(gpeCard, at('gpe') + 0.06, end('gpe') + 0.2, 780, 365);
  d.pop(kePanel, at('ke') + 0.05, end('ke') + 0.2, 780, 375);
  d.pop(trapPanel, at('ketrap') + 0.05, end('ketrap') + 0.2, 785, 378);
  d.pop(brakeCard, at('brake') + 0.06, end('brake') + 0.2, 780, 365);
  d.pop(swapPanel, at('coaster') + 0.05, end('coaster') + 0.25, 780, 382);
  d.pop(skierComp, at('skier') + 0.06, end('skier') + 0.2, 780, 375);
  d.pop(fricCard, at('friction') + 0.06, end('friction') + 0.3, 785, 375);

  return t => {
    d.upd(t);
    if (t >= at('ke') && t <= end('ke') + 0.3) {
      const p4 = P(t, mid('ke', 0.45), 0.75, easeOut);
      attr(b4, 'width', Math.max(20, 460 * p4));
      attr(b1, 'width', Math.max(20, 115 * P(t, at('ke') + 0.2, 0.5, easeOut)));
    }
    if (t >= at('ketrap') && t <= end('ketrap') + 0.3) {
      wStrikes.forEach((st, i) => st.set(P(t, at('ketrap') + 0.4 + i * 0.45, 0.35, easeOut)));
      op(rightBox, P(t, mid('ketrap', 0.48), 0.4, pop));
    }
    if (t >= at('coaster') - 0.05 && t <= end('coaster') + 0.35) {
      // Smooth cubic Bezier along track M-315,-140 C-215,-140 -195,40 -35,40
      const u = P(t, at('coaster') + 0.3, 3.8, ease);
      const omt = 1 - u;
      const bx = omt * omt * omt * (-315) + 3 * omt * omt * u * (-215) + 3 * omt * u * u * (-195) + u * u * u * (-35);
      const by = omt * omt * omt * (-140) + 3 * omt * omt * u * (-140) + 3 * omt * u * u * 40 + u * u * u * 40;
      attr(dropBall, 'cx', bx);
      attr(dropBall, 'cy', by);
      const fracLost = clamp((by - (-140)) / 180);
      gpeBar.set(1 - fracLost);
      keBar.set(fracLost);
      setText(gpeValLbl, Math.round((1 - fracLost) * 100) + ' J');
      setText(keValLbl, Math.round(fracLost * 100) + ' J');
      setText(ballSpeedLbl, 'v = ' + (10 * Math.sqrt(fracLost)).toFixed(1) + ' m/s');
      slash1.set(P(t, mid('coaster', 0.32), 0.4, easeOut));
      slash2.set(P(t, mid('coaster', 0.38), 0.4, easeOut));
      op(sqrtFormula, P(t, mid('coaster', 0.48), 0.45, pop));
    }
  };
});
