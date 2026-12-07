/* Scene 1: Diffusion & its four factors.
   Bespoke animated High -> Low Particle Diffusion Chamber reaching dynamic equilibrium,
   20 °C vs 60 °C Blue Dye Beaker Race (using kit beaker + thermometer),
   Four-Factor Diffusion Rate Dashboard (with directions!), and Biological Examples panel. */
scene('diffusion', S => {
  const { at, end, mid } = S;
  const d = sci11Director(S);

  d.add('room', sci11Room(d.bg));
  d.add('stage', sci11StageBg(d.bg));
  d.who('rohan'); d.who('dr_patel'); d.who('cell'); d.who('mole'); d.who('joule');

  // 1. Exact Definition + Concentration Gradient cards (def + grad)
  const cDef = sci11Card(d.fg,
    '**DIFFUSION — EXACT DEFINITION**\nThe **net movement** of particles from a region of **higher concentration** to **lower concentration**, due to random motion.',
    { w: 710, size: 27, tab: 'PASSIVE PROCESS', tabCol: '#0F766E', stroke: SCI11.accent, boldFill: '#FFE45C' });

  const cGrad = sci11Card(d.fg,
    '**Concentration gradient** = difference in concentration between two regions.\n• Moves **DOWN** the gradient (high → low)\n• **Passive** — requires **ZERO energy (0 ATP)** from the cell\n• Driven by particles\' **kinetic energy**',
    { w: 710, size: 25, tab: 'CONCENTRATION GRADIENT', tabCol: '#6D28D9', stroke: SCI11.violet, boldFill: '#56D69B' });

  // 2. Bespoke Animated Diffusion Chamber -> Dynamic Equilibrium (prob + eq)
  const gCham = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.sky, 'stroke-width': 4 }, gCham);
  const chamHead = T(gCham, 0, -184, 'RANDOM MOTION → NET MOVEMENT (HIGH → LOW)', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Chamber frame
  E('rect', { x: -305, y: -145, width: 610, height: 260, rx: 14, fill: '#0F2433', stroke: '#38BDF8', 'stroke-width': 3 }, gCham);
  E('line', { x1: 0, y1: -145, x2: 0, y2: 115, stroke: '#F5B731', 'stroke-width': 4, 'stroke-dasharray': '10 7' }, gCham);
  const lblL = T(gCham, -152, 146, 'HIGH concentration', { size: 21, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  const lblR = T(gCham, 152, 146, 'LOW concentration', { size: 21, weight: 800, anchor: 'middle', fill: '#94A3B8' });
  // 18 deterministic particles starting mostly on the left, spreading evenly by 'eq'
  const rr = rng(215);
  const pts = [];
  for (let i = 0; i < 18; i++) {
    const startLeft = i < 15;
    const x0 = startLeft ? (-285 + rr() * 265) : (25 + rr() * 260);
    const x1 = (i < 9) ? (-285 + rr() * 265) : (25 + rr() * 260);
    const y0 = -125 + rr() * 220;
    const el = E('circle', { r: 9, fill: ball('#38BDF8', '#0284C7'), stroke: '#E0F2FE', 'stroke-width': 1.5 }, gCham);
    pts.push({ el, x0, x1, y0, ph: rr() * TAU, sp: 1.5 + rr() * 1.4 });
  }
  const netArr = arrow(gCham, -70, -15, 80, -15, { color: '#56D69B', width: 7, head: 20 });
  const netLbl = T(gCham, 0, -34, 'NET FLOW', { size: 20, weight: 800, anchor: 'middle', fill: '#56D69B' });
  // Equilibrium bidirectional arrows
  const eqG = G(gCham);
  arrow(eqG, -58, -28, 58, -28, { color: '#FFE45C', width: 5, head: 14 });
  arrow(eqG, 58, 6, -58, 6, { color: '#FFE45C', width: 5, head: 14 });
  const eqChip = chip(eqG, 'EQUILIBRIUM: NET = 0 · RANDOM MOTION CONTINUES!', { size: 19, fill: '#14532D', stroke: '#56D69B', sw: 2.5, color: '#FFFFFF' });
  tr(eqChip, 0, 192);
  const probFoot = T(gCham, 0, 194, 'More particles on left → statistically more cross right!', { size: 21, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });

  // 3. Bespoke 20 °C vs 60 °C Blue Dye Beaker Race ('temp')
  const gTemp = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.gold, 'stroke-width': 4 }, gTemp);
  T(gTemp, 0, -184, 'TEMPERATURE RACE: BLUE DYE AT 20 °C vs 60 °C', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Left beaker (20 °C)
  const bCold = beaker(gTemp, 190, 210, { level: 0.78, liquid: '#0C4A6E', opacity: 0.55 });
  tr(bCold, -175, -5);
  const tCold = thermometer(gTemp, 130, '#38BDF8'); tr(tCold, -298, 70); tCold.set(0.32);
  T(gTemp, -175, -132, 'COLD: 20 °C', { size: 23, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(gTemp, -175, 134, 'Less kinetic energy → SLOWER', { size: 19, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });
  // Right beaker (60 °C)
  const bHot = beaker(gTemp, 190, 210, { level: 0.78, liquid: '#0C4A6E', opacity: 0.55 });
  tr(bHot, 155, -5);
  const tHot = thermometer(gTemp, 130, '#FF6B5C'); tr(tHot, 285, 70); tHot.set(0.84);
  const hw = heatWaves(gTemp, { n: 3, h: 42, spacing: 26, color: '#FF8A3D', width: 4 }); tr(hw, 155, 118);
  T(gTemp, 155, -132, 'HOT: 60 °C', { size: 23, weight: 800, anchor: 'middle', fill: '#FF8A3D' });
  T(gTemp, 155, 134, 'More kinetic energy → FASTER!', { size: 19, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });
  // Dye clouds expanding at different rates
  const coldDots = [], hotDots = [], rr2 = rng(6020);
  for (let i = 0; i < 16; i++) {
    const ang = rr2() * TAU, rad = 0.25 + rr2() * 0.75;
    coldDots.push({ el: E('circle', { r: 7, fill: '#38BDF8', opacity: 0.9 }, gTemp), ang, rad, ph: rr2() * TAU });
    hotDots.push({ el: E('circle', { r: 7, fill: '#38BDF8', opacity: 0.9 }, gTemp), ang, rad, ph: rr2() * TAU });
  }
  T(gTemp, 0, 186, '60 °C beaker turns uniformly blue FIRST — faster random collisions!', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  // 4. Four-Factor Diffusion Rate Steps ('factors')
  const sFactors = sci11Steps(d.fg, 'FOUR FACTORS — ALWAYS GIVE DIRECTION!', [
    ['GRADIENT', '**Steeper** gradient → **FASTER** diffusion'],
    ['TEMP', '**Higher** temp (more kinetic energy) → **FASTER**'],
    ['AREA', '**Larger** surface area → **FASTER** diffusion'],
    ['DISTANCE', '**Shorter** diffusion distance → **FASTER**'],
  ], { w: 730, stroke: SCI11.accent });

  // 5. Biological Examples Panel ('bio')
  const gBio = G(d.fg);
  E('rect', { x: -355, y: -220, width: 710, height: 440, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.emerald, 'stroke-width': 4 }, gBio);
  T(gBio, 0, -172, 'DIFFUSION IN LIVING ORGANISMS (GASES & LIQUIDS)', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const bioRows = [
    ['O₂ IN', '#38BDF8', -86, 'Leaf air spaces → mesophyll cells  ·  Lung alveoli → blood'],
    ['CO₂ OUT', '#F5B731', 12, 'Respiring cells → blood plasma  (or air → photosynthesising leaf)'],
    ['UREA OUT', '#A78BFA', 110, 'Liver / body cells → blood plasma for kidney removal'],
  ];
  bioRows.forEach(([tag, col, y, desc]) => {
    E('rect', { x: -322, y: y - 34, width: 644, height: 74, rx: 14, fill: 'rgba(255,255,255,0.05)', stroke: col, 'stroke-width': 2.5 }, gBio);
    const c = chip(gBio, tag, { size: 20, w: 124, fill: 'rgba(15,23,42,0.95)', stroke: col, sw: 2.5, color: col });
    tr(c, -242, y + 3);
    T(gBio, -162, y + 10, desc, { size: 19, weight: 700, fill: '#F8FAFC', font: FB });
  });
  T(gBio, 0, 182, 'Passive transport in action — zero ATP required!', { size: 22, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  d.shot(0, { set: 'room', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('grad') - 0.05, { set: 'room', cast: { mole: { x: 205, y: 475, s: 0.94, mood: 'happy' } } })
    .shot(at('prob') - 0.05, { set: 'stage', cast: { cell: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('eq') - 0.05, { set: 'stage', cast: { rohan: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('temp') - 0.05, { set: 'stage', cast: { joule: { x: 205, y: 475, s: 0.96, mood: 'smug' } } })
    .shot(at('factors') - 0.05, { set: 'room', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'deadpan' } } })
    .shot(at('bio') - 0.05, { set: 'stage', cast: { cell: { x: 205, y: 475, s: 0.96, mood: 'happy' } } });

  d.pop(cDef, at('def') + 0.06, end('def') + 0.2, 775, 365);
  d.pop(cGrad, at('grad') + 0.06, end('grad') + 0.2, 775, 370);
  d.pop(gCham, at('prob') + 0.05, end('eq') + 0.2, 780, 385);
  d.pop(gTemp, at('temp') + 0.05, end('temp') + 0.2, 780, 385);
  d.pop(sFactors, at('factors') + 0.05, end('factors') + 0.2, 780, 385);
  d.pop(gBio, at('bio') + 0.05, end('bio') + 0.3, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('prob') && t <= end('eq') + 0.3) {
      const pEq = P(t, at('eq') - 0.2, 1.4, ease);
      const onEq = t >= at('eq') - 0.05;
      pts.forEach(p => {
        const bx = lerp(p.x0, p.x1, pEq);
        const jx = Math.sin(t * p.sp * 2.1 + p.ph) * 14;
        const jy = Math.cos(t * p.sp * 1.9 + p.ph) * 14;
        attr(p.el, 'cx', clamp(bx + jx, -290, 290));
        attr(p.el, 'cy', clamp(p.y0 + jy, -130, 100));
      });
      op(netArr, 1 - pEq); op(netLbl, 1 - pEq);
      op(eqG, pEq);
      op(probFoot, 1 - pEq);
      setText(chamHead, onEq ? 'EQUILIBRIUM — CONCENTRATIONS EQUAL!' : 'RANDOM MOTION → NET MOVEMENT (HIGH → LOW)');
      setText(lblL, onEq ? 'EQUAL concentration' : 'HIGH concentration');
      setText(lblR, onEq ? 'EQUAL concentration' : 'LOW concentration');
    }
    if (t >= at('temp') && t <= end('temp') + 0.3) {
      hw.upd(t);
      const f = clamp((t - at('temp')) / Math.max(0.1, end('temp') - at('temp')));
      coldDots.forEach(p => {
        const r = p.rad * lerp(14, 42, f);
        attr(p.el, 'cx', -175 + Math.cos(p.ang + t * 0.6) * r);
        attr(p.el, 'cy', -5 + Math.sin(p.ang + t * 0.5) * r * 0.85);
      });
      hotDots.forEach(p => {
        const r = p.rad * lerp(14, 78, clamp(f * 1.55));
        attr(p.el, 'cx', 155 + Math.cos(p.ang + t * 2.4 + p.ph) * r);
        attr(p.el, 'cy', -5 + Math.sin(p.ang + t * 2.1 + p.ph) * r * 0.85);
      });
    }
    if (t >= at('factors') && t <= end('factors') + 0.3) {
      const f = clamp((t - at('factors')) / Math.max(0.1, end('factors') - at('factors')));
      sFactors.step(1 + f * 3.8);
    }
  };
});
