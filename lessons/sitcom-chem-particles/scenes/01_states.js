/* Scene 1: The three states & particle model.
   Showpiece: Animated 3-Box Solid / Liquid / Gas Particle Simulator where LIQUID particles visibly
   stay tightly packed & touching at the bottom (NEVER huge gas-like gaps!), plus Animated Air vs Water
   Syringe Compressibility Demo and Equal-Volume Density Comparison debunking "heavier solid particles". */
scene('states', S => {
  const { at, end } = S;
  const d = sci11Director(S);

  d.add('room', sci11Room(d.bg));
  d.add('stage', sci11StageBg(d.bg));
  d.who('rohan'); d.who('dr_patel'); d.who('mole'); d.who('joule');

  // 1. Kinetic particle theory intro card
  const cKpt = sci11Card(d.fg,
    '**Kinetic particle theory:** all matter is made of tiny particles in constant, random motion.\nTheir **arrangement**, **spacing**, and **motion** explain shape, volume, density, and compressibility.',
    { w: 710, size: 26, tab: 'KINETIC PARTICLE THEORY', tabCol: '#0F766E', stroke: SCI11.accent, boldFill: '#FFE45C' });

  // 2. SHOWPIECE: Animated 3-Box Solid / Liquid / Gas Particle Simulator
  const simG = G(d.fg);
  E('rect', { x: -355, y: -235, width: 710, height: 470, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.accent, 'stroke-width': 4 }, simG);
  T(simG, 0, -190, 'PARTICLE ARRANGEMENT & MOTION — THREE STATES', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const makeBox = (cx, title, col, sub1, sub2) => {
    const b = G(simG); tr(b, cx, -12);
    E('rect', { x: -102, y: -145, width: 204, height: 300, rx: 16, fill: 'rgba(255,255,255,0.03)', stroke: col, 'stroke-width': 3 }, b);
    T(b, 0, -114, title, { size: 22, weight: 800, anchor: 'middle', fill: col });
    E('rect', { x: -86, y: -98, width: 172, height: 172, rx: 10, fill: '#0A1926', stroke: '#475569', 'stroke-width': 2.5 }, b);
    const inner = G(b);
    T(b, 0, 102, sub1, { size: 16.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });
    T(b, 0, 128, sub2, { size: 16, weight: 700, anchor: 'middle', fill: col, font: FB });
    return { g: b, inner };
  };

  const bSolid = makeBox(-226, 'SOLID', '#38BDF8', 'Regular lattice · Vibrate', 'Fixed shape & volume');
  const bLiquid = makeBox(0, 'LIQUID', '#34D399', 'Disordered · Slide past', 'Fixed volume · No shape');
  const bGas = makeBox(226, 'GAS', '#FBBF24', 'Far apart · Rapid random', 'Fills box · Compressible');

  // Solid: 4x4 tightly packed regular lattice touching cleanly (r = 15, step = 31)
  const sDots = [];
  for (let row = 0; row < 4; row++) {
    for (let col = 0; col < 4; col++) {
      const x0 = -46.5 + col * 31, y0 = 56 - row * 31;
      sDots.push({ el: E('circle', { r: 15, fill: ball('#38BDF8', '#0284C7') }, bSolid.inner), x0, y0, ph: (row * 4 + col) * 0.9 });
    }
  }

  // Liquid: 16 particles tightly packed & TOUCHING at the bottom (disordered rows, centre spacing ~31-33 px!)
  const rrL = rng(41);
  const lPts = [
    [-64, 58], [-33, 58], [-2, 58], [29, 58], [60, 58],
    [-55, 30], [-23, 29], [9, 30], [41, 29], [67, 32],
    [-64, 2], [-34, 0], [-3, 2], [28, 1], [59, 3],
    [-16, -24],
  ];
  const lDots = lPts.map(([x0, y0], i) => ({
    el: E('circle', { r: 15, fill: ball('#34D399', '#059669') }, bLiquid.inner),
    x0, y0, ph: rrL() * TAU, sp: 1.5 + rrL() * 1.1,
  }));
  const touchBadge = chip(simG, 'STILL TOUCHING! (NEVER HUGE GAPS)', { size: 18, fill: '#064E3B', stroke: '#34D399', sw: 2.5, color: '#A7F3D0' });
  tr(touchBadge, 0, 192);

  // Gas: 6 widely separated fast particles bouncing across the entire 172x172 box
  const rrG = rng(89);
  const gDots = [];
  for (let i = 0; i < 6; i++) {
    gDots.push({
      el: E('circle', { r: 15, fill: ball('#FBBF24', '#D97706') }, bGas.inner),
      x0: -66 + rrG() * 132, y0: -78 + rrG() * 132,
      vx: (rrG() > 0.5 ? 1 : -1) * (95 + rrG() * 75),
      vy: (rrG() > 0.5 ? 1 : -1) * (95 + rrG() * 75),
    });
  }
  const bounce = (u, a, b) => { const L = b - a, m = ((u - a) % (2 * L) + 2 * L) % (2 * L); return a + (m < L ? m : 2 * L - m); };
  const simFoot = T(simG, 0, 196, '', { size: 19, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });

  // 3. Animated Air vs Water Syringe Compressibility Demo ('tyre')
  const syrG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.sky, 'stroke-width': 4 }, syrG);
  T(syrG, 0, -180, 'COMPRESSIBILITY: AIR SYRINGE vs WATER SYRINGE', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const drawSyringe = (y, title, col) => {
    const sg = G(syrG); tr(sg, 0, y);
    T(sg, -315, -50, title, { size: 20, weight: 800, fill: col });
    // Barrel (-210 to +210, height 76)
    E('rect', { x: -210, y: -38, width: 420, height: 76, rx: 8, fill: 'rgba(200,230,250,0.08)', stroke: GLASS.stroke, 'stroke-width': 3.5 }, sg);
    // Sealed nozzle on right
    E('rect', { x: 210, y: -12, width: 32, height: 24, rx: 4, fill: '#475569', stroke: '#CBD5E1', 'stroke-width': 2.5 }, sg);
    E('rect', { x: 240, y: -16, width: 12, height: 32, rx: 3, fill: '#EF4444' }, sg);
    const pLayer = G(sg);
    const plunger = G(sg);
    E('rect', { x: -16, y: -34, width: 22, height: 68, rx: 4, fill: '#1E293B', stroke: col, 'stroke-width': 3 }, plunger);
    E('rect', { x: -125, y: -7, width: 110, height: 14, rx: 4, fill: '#94A3B8' }, plunger);
    E('rect', { x: -135, y: -26, width: 14, height: 52, rx: 5, fill: '#CBD5E1' }, plunger);
    return { g: sg, pLayer, plunger };
  };
  const airSyr = drawSyringe(-76, 'GAS (AIR) — COMPRESSIBLE', '#FBBF24');
  const watSyr = drawSyringe(92, 'LIQUID (WATER) — INCOMPRESSIBLE', '#38BDF8');

  const rrA = rng(19);
  const airParticles = [];
  for (let i = 0; i < 10; i++) {
    airParticles.push({
      el: E('circle', { r: 8.5, fill: ball('#FBBF24', '#D97706') }, airSyr.pLayer),
      fx: rrA(), fy: -24 + rrA() * 48, ph: rrA() * TAU,
    });
  }
  // Tightly packed water particles filling the water syringe barrel
  for (let row = 0; row < 3; row++) {
    for (let col = 0; col < 15; col++) {
      const cx = -165 + col * 24 + (row % 2) * 8;
      if (cx < 194) E('circle', { cx, cy: -22 + row * 22, r: 10.5, fill: ball('#38BDF8', '#0284C7') }, watSyr.pLayer);
    }
  }
  const blockTag = chip(watSyr.g, 'BLOCKED — ALREADY TOUCHING!', { size: 17, fill: '#7F1D1D', stroke: '#FF6B6B', sw: 2.5, color: '#FECACA' });
  tr(blockTag, 15, 58);
  T(syrG, 0, 198, 'Squeezing a gas cuts **empty space** — particles NEVER shrink!', { size: 19, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });

  // 4. Density comparison panel ('density_q' + 'density')
  const densG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.violet, 'stroke-width': 4 }, densG);
  T(densG, 0, -180, 'USUAL DENSITY ORDER: SOLID > LIQUID >> GAS', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const drawCube = (cx, label, col, pts) => {
    const cg = G(densG); tr(cg, cx, -18);
    E('rect', { x: -78, y: -78, width: 156, height: 156, rx: 12, fill: '#0A1926', stroke: col, 'stroke-width': 3 }, cg);
    pts.forEach(([x, y]) => E('circle', { cx: x, cy: y, r: 13.5, fill: ball(col, '#1E293B') }, cg));
    T(cg, 0, 108, label, { size: 19, weight: 800, anchor: 'middle', fill: col });
    T(cg, 0, -94, 'Equal 1 cm³', { size: 17, weight: 700, anchor: 'middle', fill: '#94A3B8', font: FB });
  };
  const sq16 = []; for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) sq16.push([-45 + c * 30, -45 + r * 30]);
  const sq13 = [[-52, 48], [-22, 50], [8, 46], [42, 48], [-44, 18], [-12, 20], [20, 16], [52, 22], [-50, -12], [-18, -10], [16, -14], [46, -8], [-2, -40]];
  const sq3 = [[-42, -32], [38, -8], [-12, 42]];
  drawCube(-220, 'SOLID (High)', '#38BDF8', sq16);
  drawCube(0, 'LIQUID (Close)', '#34D399', sq13);
  drawCube(220, 'GAS (Very low)', '#FBBF24', sq3);
  const mythQ = chip(densG, 'Rohan: "Solid particles are heavier?"', { size: 20, fill: '#1E293B', stroke: '#38BDF8', sw: 2.5, color: '#BAE6FD' });
  tr(mythQ, 0, 152);
  const densStmp = sci11Stamp(densG, 'SAME MASS PER PARTICLE!', '#56D69B');
  tr(densStmp, 0, -25, 0.72);
  const densNote = T(densG, 0, 178, 'Identical particles — density differs only because of **particle spacing**!', { size: 19.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#56D69B', font: FB });

  d.shot(0, { set: 'room', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('solid') - 0.05, { set: 'stage', cast: { mole: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('liquid') - 0.05, { set: 'stage', cast: { mole: { x: 205, y: 465, s: 0.96, mood: 'smug' } } })
    .shot(at('gas') - 0.05, { set: 'stage', cast: { joule: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('tyre') - 0.05, { set: 'stage', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('density_q') - 0.05, { set: 'room', cast: { rohan: { x: 205, y: 495, s: 0.95, mood: 'smug' } } })
    .shot(at('density') - 0.05, { conf: 'mole', cast: { mole: { x: 235, y: 440, s: 1.0, mood: 'annoyed' } } });

  d.shake(at('density') + 0.12, 8);
  d.pop(cKpt, at('kpt') + 0.06, end('kpt') + 0.2, 775, 365);
  d.pop(simG, at('solid') + 0.05, end('gas') + 0.2, 780, 385);
  d.pop(syrG, at('tyre') + 0.06, end('tyre') + 0.2, 780, 385);
  d.pop(densG, at('density_q') + 0.06, end('density') + 0.3, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('solid') - 0.05 && t <= end('gas') + 0.3) {
      const onS = t < at('liquid') - 0.05;
      const onL = t >= at('liquid') - 0.05 && t < at('gas') - 0.05;
      const onG = t >= at('gas') - 0.05;
      op(bSolid.g, onS ? 1 : 0.42);
      op(bLiquid.g, onL ? 1 : 0.42);
      op(bGas.g, onG ? 1 : 0.42);
      op(touchBadge, onL ? 1 : 0);
      setText(simFoot, onS ? 'Solid: packed lattice · vibrates in fixed spots' : onG ? 'Gas: huge empty spaces · rapid random collisions' : '');
      sDots.forEach(p => {
        attr(p.el, 'cx', p.x0 + Math.sin(t * 24 + p.ph) * 2.1);
        attr(p.el, 'cy', p.y0 + Math.cos(t * 27 + p.ph) * 2.1);
      });
      lDots.forEach(p => {
        attr(p.el, 'cx', clamp(p.x0 + Math.sin(t * p.sp + p.ph) * 6.5, -69, 69));
        attr(p.el, 'cy', clamp(p.y0 + Math.cos(t * (p.sp * 1.15) + p.ph) * 4.5, -26, 58));
      });
      gDots.forEach(p => {
        attr(p.el, 'cx', bounce(p.x0 + p.vx * t, -70, 70));
        attr(p.el, 'cy', bounce(p.y0 + p.vy * t, -82, 58));
      });
    }
    if (t >= at('tyre') - 0.05 && t <= end('tyre') + 0.3) {
      const comp = wave(t - at('tyre'), 3.2);
      const px = lerp(-180, 30, comp);
      tr(airSyr.plunger, px, 0);
      airParticles.forEach(p => {
        const minX = px + 18, maxX = 196;
        const x = minX + p.fx * (maxX - minX) + Math.sin(t * 7 + p.ph) * 5;
        const y = p.fy + Math.cos(t * 6 + p.ph) * 4;
        attr(p.el, 'cx', clamp(x, minX, maxX));
        attr(p.el, 'cy', clamp(y, -26, 26));
      });
      tr(watSyr.plunger, -182 + Math.sin(t * 18) * 2.5, 0);
    }
    if (t >= at('density_q') - 0.05) {
      const ans = t >= at('density') - 0.05;
      op(mythQ, ans ? 0 : 1);
      op(densNote, ans ? 1 : 0);
      densStmp.set(ans ? P(t, at('density') + 0.12, 0.35, linear) : 0);
    }
  };
});
