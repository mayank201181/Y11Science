/* Scene 3: Gas pressure, temperature & volume.
   Showpieces:
   1. Animated Rigid Gas Chamber with wall-impact sparks, Bunsen burner, thermometer & analog pressure gauge.
   2. Slamming "PARTICLES DO NOT SWELL!" myth-buster stamp.
   3. Animated Free-Piston Syringe (T up -> V up at constant P) & Compression Syringe (P up -> V down at constant T).
   4. Crisp 3-row Gas Behaviour Summary Table matching chem-particles.ts. */
scene('gases', S => {
  const { at, end } = S;
  const d = sci11Director(S);

  d.add('room', sci11Room(d.bg));
  d.add('stage', sci11StageBg(d.bg));
  d.who('rohan'); d.who('dr_patel'); d.who('mole'); d.who('joule');

  // 1. Animated Rigid Gas Collision Chamber ('wall' + 'temp_p')
  const chG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.gold, 'stroke-width': 4 }, chG);
  const chTitle = T(chG, 0, -186, 'GAS PRESSURE = WALL COLLISIONS (FORCE / AREA)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Rigid chamber box: x = -285..+35 (w=320), y = -135..+75 (h=210)
  E('rect', { x: -285, y: -135, width: 320, height: 210, rx: 12, fill: '#081522', stroke: '#94A3B8', 'stroke-width': 6 }, chG);
  const rCh = rng(63), gDots = [], flashes = [];
  for (let i = 0; i < 12; i++) {
    gDots.push({
      el: E('circle', { r: 9.5, fill: ball('#FBBF24', '#D97706') }, chG),
      x0: -265 + rCh() * 280, y0: -115 + rCh() * 170,
      vx: (rCh() > 0.5 ? 1 : -1) * (65 + rCh() * 55),
      vy: (rCh() > 0.5 ? 1 : -1) * (65 + rCh() * 55),
    });
  }
  // Wall impact flash spots
  [[-284, -70], [-284, 15], [34, -85], [34, 25], [-190, -134], [-65, -134], [-130, 74]].forEach(([x, y], i) => {
    flashes.push({ el: E('circle', { cx: x, cy: y, r: 12, fill: glow('#FFE45C') }, chG), ph: i * 0.7 });
  });
  const chBunsen = bunsen(chG, 0.7); tr(chBunsen, -125, 198);
  // Right side: Analog Pressure Gauge
  const gDial = G(chG); tr(gDial, 195, -24);
  E('circle', { r: 92, fill: '#0F172A', stroke: '#CBD5E1', 'stroke-width': 5 }, gDial);
  E('path', { d: 'M-64,34 A72,72 0 1,1 64,34', fill: 'none', stroke: '#334155', 'stroke-width': 12, 'stroke-linecap': 'round' }, gDial);
  E('path', { d: 'M32,-64 A72,72 0 0,1 64,34', fill: 'none', stroke: '#EF4444', 'stroke-width': 12, 'stroke-linecap': 'round' }, gDial);
  T(gDial, 0, -34, 'PRESSURE', { size: 17, weight: 800, anchor: 'middle', fill: '#94A3B8' });
  const needle = E('line', { x1: 0, y1: 0, x2: 0, y2: -62, stroke: '#FFE45C', 'stroke-width': 5, 'stroke-linecap': 'round' }, gDial);
  E('circle', { r: 9, fill: '#FFE45C' }, gDial);
  const pRead = T(gDial, 0, 56, 'NORMAL', { size: 20, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const chFoot = T(chG, 185, 134, 'Constant volume (rigid)\nNot caused by gas weight!', { size: 17.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB, lh: 24 });

  // 2. Myth-buster: Particles do NOT swell or shrink ('noswell_q' + 'noswell')
  const mythG = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.bad, 'stroke-width': 4 }, mythG);
  T(mythG, 0, -170, 'CLASSIC EXAM TRAP — PARTICLE SIZE NEVER CHANGES!', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Left crossed-out myth
  E('rect', { x: -315, y: -130, width: 292, height: 228, rx: 14, fill: 'rgba(239,68,68,0.1)', stroke: '#EF4444', 'stroke-width': 3 }, mythG);
  T(mythG, -169, -98, '✗  WRONG IDEA', { size: 20, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  E('circle', { cx: -225, cy: -14, r: 34, fill: ball('#FB7185', '#991B1B') }, mythG);
  E('circle', { cx: -115, cy: -14, r: 34, fill: ball('#FB7185', '#991B1B') }, mythG);
  T(mythG, -169, 68, '"Particles swell bigger!"', { size: 18, weight: 700, anchor: 'middle', fill: '#FECACA', font: FB });
  const xMark = cross(mythG, 44, '#EF4444'); tr(xMark, -169, -14);
  // Right truth
  E('rect', { x: 23, y: -130, width: 292, height: 228, rx: 14, fill: 'rgba(86,214,155,0.1)', stroke: '#56D69B', 'stroke-width': 3 }, mythG);
  T(mythG, 169, -98, '✓  KINETIC THEORY', { size: 20, weight: 800, anchor: 'middle', fill: '#56D69B' });
  [[95, -36], [175, -18], [242, -40], [130, 18], [218, 22]].forEach(([x, y]) => {
    E('circle', { cx: x, cy: y, r: 11, fill: ball('#FBBF24', '#D97706') }, mythG);
    arrow(mythG, x + 13, y, x + 36, y - 8, { color: '#FFE45C', width: 3, head: 9 });
  });
  T(mythG, 169, 68, 'Same size · Move **FASTER**!', { size: 18, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#56D69B', font: FB });
  const swStmp = sci11Stamp(mythG, 'PARTICLES DO NOT SWELL!', '#56D69B');
  tr(swStmp, 0, 146, 0.66);

  // 3. Free-Piston Heating Syringe ('temp_v')
  const tvG = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.emerald, 'stroke-width': 4 }, tvG);
  T(tvG, 0, -170, 'TEMPERATURE ↑ AT CONSTANT PRESSURE → VOLUME ↑', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: -290, y: -96, width: 470, height: 140, rx: 10, fill: 'rgba(200,230,250,0.08)', stroke: GLASS.stroke, 'stroke-width': 4 }, tvG);
  const tvDots = [];
  const rTv = rng(27);
  for (let i = 0; i < 10; i++) tvDots.push({ el: E('circle', { r: 9.5, fill: ball('#FBBF24', '#D97706') }, tvG), fx: rTv(), y0: -78 + rTv() * 104, ph: rTv() * TAU });
  const tvPiston = G(tvG);
  E('rect', { x: -12, y: -90, width: 24, height: 128, rx: 4, fill: '#1E293B', stroke: '#34D399', 'stroke-width': 3.5 }, tvPiston);
  E('rect', { x: 12, y: -12, width: 110, height: 24, rx: 4, fill: '#94A3B8' }, tvPiston);
  E('rect', { x: 120, y: -42, width: 16, height: 84, rx: 5, fill: '#CBD5E1' }, tvPiston);
  const tvHeat = heatWaves(tvG, { n: 5, h: 48, spacing: 46, color: '#FB923C', width: 4.5 }); tr(tvHeat, -110, 108);
  T(tvG, 0, 146, 'Hot water → faster particles push free plunger out → **gas expands**', { size: 19, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#56D69B', font: FB });
  T(tvG, 0, 182, 'Freezer → slower particles → fewer, softer hits → **balloon shrinks!**', { size: 18, weight: 700, anchor: 'middle', fill: '#BAE6FD', boldFill: '#38BDF8', font: FB });

  // 4. Compression at Constant Temperature — Boyle's Law ('press_v')
  const pvG = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.violet, 'stroke-width': 4 }, pvG);
  T(pvG, 0, -170, 'PRESSURE ↑ AT CONSTANT TEMP → VOLUME ↓ (BOYLE\'S LAW)', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: -290, y: -96, width: 470, height: 140, rx: 10, fill: 'rgba(200,230,250,0.08)', stroke: GLASS.stroke, 'stroke-width': 4 }, pvG);
  const pvDots = [];
  const rPv = rng(71);
  for (let i = 0; i < 12; i++) pvDots.push({ el: E('circle', { r: 9.5, fill: ball('#C084FC', '#7E22CE') }, pvG), fx: rPv(), y0: -78 + rPv() * 104, ph: rPv() * TAU });
  const pvPiston = G(pvG);
  E('rect', { x: -12, y: -90, width: 24, height: 128, rx: 4, fill: '#1E293B', stroke: '#C084FC', 'stroke-width': 3.5 }, pvPiston);
  E('rect', { x: 12, y: -12, width: 110, height: 24, rx: 4, fill: '#94A3B8' }, pvPiston);
  E('rect', { x: 120, y: -42, width: 16, height: 84, rx: 5, fill: '#CBD5E1' }, pvPiston);
  arrow(pvG, 326, -26, 242, -26, { color: '#FB923C', width: 6, head: 18 });
  T(pvG, 284, -52, 'PUSH', { size: 19, weight: 800, anchor: 'middle', fill: '#FDBA74' });
  T(pvG, 0, 108, 'Constant T → **same speed** · Smaller space → more wall hits per area', { size: 17.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });
  const boyleChip = chip(pvG, 'Inversely proportional: Double Volume → Half Pressure!', { size: 19, fill: '#3B0764', stroke: '#C084FC', sw: 2.5, color: '#F3E8FF' });
  tr(boyleChip, 0, 166);

  // 5. 3-Row Summary Table ('summary')
  const sumSteps = sci11Steps(d.fg, 'IGCSE GAS BEHAVIOUR — QUALITATIVE SUMMARY', [
    ['T ↑ (const V)', 'Pressure **↑** — faster, harder wall hits'],
    ['T ↑ (const P)', 'Volume **↑** — expands to balance pressure'],
    ['P ↑ (const T)', 'Volume **↓** — less space (speed unchanged)'],
  ], { w: 720, stroke: SCI11.gold });

  d.shot(0, { set: 'stage', cast: { joule: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('temp_p') - 0.05, { set: 'stage', cast: { joule: { x: 205, y: 465, s: 0.96, mood: 'smug' } } })
    .shot(at('noswell_q') - 0.05, { set: 'room', cast: { rohan: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('noswell') - 0.05, { conf: 'joule', cast: { joule: { x: 235, y: 440, s: 1.0, mood: 'annoyed' } } })
    .shot(at('temp_v') - 0.05, { set: 'stage', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('press_v') - 0.05, { set: 'stage', cast: { mole: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('summary') - 0.05, { set: 'stage', cast: { joule: { x: 205, y: 465, s: 0.96, mood: 'smug' } } });

  d.shake(at('noswell') + 0.12, 8);
  d.pop(chG, at('wall') + 0.05, end('temp_p') + 0.2, 780, 385);
  d.pop(mythG, at('noswell_q') + 0.06, end('noswell') + 0.2, 780, 385);
  d.pop(tvG, at('temp_v') + 0.06, end('temp_v') + 0.2, 780, 385);
  d.pop(pvG, at('press_v') + 0.06, end('press_v') + 0.2, 780, 385);
  d.pop(sumSteps, at('summary') + 0.06, end('summary') + 0.3, 780, 385);

  const bounce = (u, a, b) => { const L = b - a, m = ((u - a) % (2 * L) + 2 * L) % (2 * L); return a + (m < L ? m : 2 * L - m); };

  return t => {
    d.upd(t);
    if (t >= at('wall') - 0.05 && t <= end('temp_p') + 0.3) {
      const hot = t >= at('temp_p') - 0.05;
      const heatP = hot ? P(t, at('temp_p'), 2.5, ease) : 0;
      const spd = lerp(1.0, 2.35, heatP);
      chBunsen.set(hot ? 'blue' : 'off');
      if (hot) chBunsen.upd(t);
      setText(chTitle, hot ? 'TEMP ↑ AT CONSTANT VOLUME → PRESSURE ↑!' : 'GAS PRESSURE = WALL COLLISIONS (FORCE / AREA)');
      setText(pRead, heatP > 0.45 ? 'HIGH!' : 'NORMAL');
      attr(pRead, 'fill', heatP > 0.45 ? '#FF6B6B' : '#56D69B');
      const ang = lerp(-55, 78, heatP) + Math.sin(t * 14) * (2 + 4 * heatP);
      needle.setAttribute('transform', `rotate(${ang.toFixed(1)})`);
      gDots.forEach(p => {
        attr(p.el, 'cx', bounce(p.x0 + p.vx * t * spd, -270, 20));
        attr(p.el, 'cy', bounce(p.y0 + p.vy * t * spd, -120, 60));
      });
      flashes.forEach(f => op(f.el, (0.2 + 0.8 * heatP) * Math.pow(wave(t * (1.2 + heatP * 1.8), 0.7, f.ph), 3)));
    }
    if (t >= at('noswell_q') - 0.05 && t <= end('noswell') + 0.3) {
      const ans = t >= at('noswell') - 0.05;
      op(xMark, ans ? 1 : 0.35);
      swStmp.set(ans ? P(t, at('noswell') + 0.12, 0.32, linear) : 0);
    }
    if (t >= at('temp_v') - 0.05 && t <= end('temp_v') + 0.3) {
      tvHeat.upd(t);
      const exp = P(t, at('temp_v'), 2.6, ease);
      const px = lerp(-35, 130, exp);
      tr(tvPiston, px, -26);
      tvDots.forEach(p => {
        const x = lerp(-274, px - 22, p.fx) + Math.sin(t * 7 + p.ph) * 10;
        const y = p.y0 + Math.cos(t * 6.5 + p.ph) * 8;
        attr(p.el, 'cx', clamp(x, -274, px - 22));
        attr(p.el, 'cy', clamp(y, -80, 28));
      });
    }
    if (t >= at('press_v') - 0.05 && t <= end('press_v') + 0.3) {
      const cmp = wave(t - at('press_v'), 3.4);
      const px = lerp(95, -70, cmp);
      tr(pvPiston, px, -26);
      pvDots.forEach(p => {
        const x = lerp(-274, px - 22, p.fx) + Math.sin(t * 5 + p.ph) * 8;
        const y = p.y0 + Math.cos(t * 5.2 + p.ph) * 7;
        attr(p.el, 'cx', clamp(x, -274, px - 22));
        attr(p.el, 'cy', clamp(y, -80, 28));
      });
    }
  };
});
