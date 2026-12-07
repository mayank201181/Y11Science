/* Scene 1: Collision theory & 5 rate factors.
   Definitions -> H2 + I2 particle bounce box -> Mark-scheme wording compare ->
   Concentration & Pressure density boxes -> Surface area lump-to-powder cube split ->
   Temperature dual-effect & 10°C doubling ladder -> SHOWPIECE: Catalyst Lower-Ea Tunnel Profile
   (410 -> 320 peak, Ea 160 -> 70 kJ/mol, ΔH = -100 unchanged) -> Enzymes denaturation curve. */
scene('collision', S => {
  const { at, end, mid } = S;
  const d = sci11Director(S);

  d.add('stage', sci11StageBg(d.bg));
  d.who('rohan'); d.who('dr_patel'); d.who('mole'); d.who('joule'); d.who('cell');

  // 1. Collision theory definition ('theory')
  const cDef = sci11Card(d.fg,
    '**COLLISION THEORY — TWO STRICT CONDITIONS:**\n1. Colliding particles must have energy **≥ Activation Energy (Ea)**\n   (minimum energy needed for a successful collision)\n2. Particles must collide with the **correct orientation**!',
    { w: 715, size: 23.5, tab: 'COLLISION THEORY', tabCol: '#0F766E', stroke: SCI11.accent, boldFill: '#FFE45C' });

  // 2. H2 + I2 room-temp collision bounce box ('h2i2')
  const bouncePanel = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.violet, 'stroke-width': 4 }, bouncePanel);
  T(bouncePanel, 0, -172, 'H₂ + I₂ AT ROOM TEMP — TRILLIONS OF BOUNCES!', { size: 21.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Left chamber: Unsuccessful (E < Ea)
  E('rect', { x: -322, y: -138, width: 300, height: 245, rx: 14, fill: 'rgba(127,29,29,0.28)', stroke: '#FF6B6B', 'stroke-width': 3 }, bouncePanel);
  T(bouncePanel, -172, -106, 'E < Ea  →  BOUNCE OFF!', { size: 18, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  const failA = E('circle', { r: 16, fill: ball('#38BDF8', '#0284C7') }, bouncePanel);
  const failB = E('circle', { r: 22, fill: ball('#C084FC', '#6D28D9') }, bouncePanel);
  T(bouncePanel, -172, 86, 'Most collisions fail (energy too low)', { size: 16.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  // Right chamber: Successful (E >= Ea + correct orientation)
  E('rect', { x: 22, y: -138, width: 300, height: 245, rx: 14, fill: 'rgba(20,83,45,0.34)', stroke: '#56D69B', 'stroke-width': 3 }, bouncePanel);
  T(bouncePanel, 172, -106, 'E ≥ Ea + ORIENTATION ✓', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const hitGlow = E('circle', { cx: 172, cy: -16, r: 58, fill: glow('#FFE45C') }, bouncePanel);
  const sucA = E('circle', { r: 16, fill: ball('#38BDF8', '#0284C7') }, bouncePanel);
  const sucB = E('circle', { r: 22, fill: ball('#C084FC', '#6D28D9') }, bouncePanel);
  const sucProd = chip(bouncePanel, '2HI FORMED!', { size: 18, fill: '#14532D', stroke: '#56D69B', sw: 2.5, color: '#FFE45C' });
  tr(sucProd, 172, 50);
  E('rect', { x: -322, y: 126, width: 644, height: 64, rx: 14, fill: 'rgba(15,23,42,0.9)', stroke: SCI11.gold, 'stroke-width': 2.5 }, bouncePanel);
  T(bouncePanel, 0, 165, 'Rate depends on (1) collision FREQUENCY & (2) PROPORTION with E ≥ Ea!', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });

  // 3. Mark-scheme wording compare ('wording')
  const wordComp = sci11Compare(d.fg,
    { title: '✗ LOSES THE MARK', col: SCI11.bad, body: '• "Particles have **more collisions**"\n• Missing TIME!\n• Missing **SUCCESSFUL**!' },
    { title: '✓ FULL IGCSE CREDIT', col: SCI11.good, body: '• "**More FREQUENT successful collisions**"\n• OR "**more successful collisions PER SECOND**!"' },
    { w: 720 });

  // 4. Concentration & Pressure density boxes ('concpress')
  const concPanel = G(d.fg);
  E('rect', { x: -355, y: -218, width: 710, height: 436, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.sky, 'stroke-width': 4 }, concPanel);
  T(concPanel, 0, -174, 'FACTORS 1 & 2: CONCENTRATION (SOLN) & PRESSURE (GAS)', { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(concPanel, -172, -134, 'Low Conc / Low Pressure', { size: 19, weight: 800, anchor: 'middle', fill: '#94A3B8' });
  T(concPanel, 172, -134, 'High Conc / High Pressure', { size: 19, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const boxLo = particleBox(concPanel, 260, 210, { n: 8, r: 9, color: '#38BDF8', dark: '#0284C7', state: 'gas', seed: 11 });
  tr(boxLo, -302, -114);
  const boxHi = particleBox(concPanel, 260, 210, { n: 24, r: 9, color: '#56D69B', dark: '#15803D', state: 'gas', seed: 29 });
  tr(boxHi, 42, -114);
  arrow(concPanel, -26, -10, 26, -10, { color: SCI11.gold, width: 5, head: 14 });
  E('rect', { x: -324, y: 122, width: 648, height: 76, rx: 14, fill: 'rgba(12,74,110,0.45)', stroke: '#38BDF8', 'stroke-width': 2.5 }, concPanel);
  T(concPanel, 0, 152, 'More particles per unit volume → MORE FREQUENT successful collisions!', { size: 18.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(concPanel, 0, 182, 'TRAP: Adding extra volume at the SAME concentration does NOT speed rate!', { size: 17, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });

  // 5. Surface area lump-to-powder cube split ('surface')
  const surfPanel = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.accent, 'stroke-width': 4 }, surfPanel);
  T(surfPanel, 0, -170, 'FACTOR 3: SURFACE AREA (LUMP vs FINE POWDER)', { size: 21.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Left: single solid lump (only outer perimeter exposed)
  E('rect', { x: -262, y: -115, width: 176, height: 176, rx: 12, fill: '#475569', stroke: '#2DD4BF', 'stroke-width': 7 }, surfPanel);
  T(surfPanel, -174, -22, 'LARGE LUMP', { size: 20, weight: 800, anchor: 'middle', fill: '#E2E8F0' });
  T(surfPanel, -174, 8, 'Inside trapped!', { size: 16.5, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });
  T(surfPanel, -174, 96, 'Small SA : Volume ratio', { size: 18, weight: 800, anchor: 'middle', fill: '#94A3B8' });
  arrow(surfPanel, -54, -27, 46, -27, { color: SCI11.gold, width: 5.5, head: 15 });
  T(surfPanel, -4, -44, 'CRUSH', { size: 16, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Right: 4x4 grid of powder cubes (every face glowing teal!)
  const powG = G(surfPanel); tr(powG, 172, -27);
  const powCubes = [];
  for (let r = 0; r < 4; r++) {
    for (let c = 0; c < 4; c++) {
      const bx = (c - 1.5) * 44, by = (r - 1.5) * 44;
      const sq = E('rect', { x: -16, y: -16, width: 32, height: 32, rx: 5, fill: '#475569', stroke: '#56D69B', 'stroke-width': 4 }, powG);
      powCubes.push({ sq, bx, by });
    }
  }
  T(surfPanel, 172, 96, 'HUGE SA : Volume ratio!', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B' });
  E('rect', { x: -322, y: 124, width: 644, height: 64, rx: 14, fill: 'rgba(20,83,45,0.55)', stroke: '#56D69B', 'stroke-width': 2.5 }, surfPanel);
  T(surfPanel, 0, 163, 'More exposed surface particles → more frequent successful collisions!', { size: 17, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });

  // 6. Temperature dual-effect + 10°C doubling ladder ('temp')
  const tempPanel = G(d.fg);
  E('rect', { x: -355, y: -222, width: 710, height: 444, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: '#FF8A3D', 'stroke-width': 4 }, tempPanel);
  T(tempPanel, 0, -178, 'FACTOR 4: TEMPERATURE — TWO COLLISION EFFECTS!', { size: 21.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Effect 1 box
  E('rect', { x: -325, y: -144, width: 306, height: 158, rx: 16, fill: 'rgba(255,138,61,0.14)', stroke: '#FF8A3D', 'stroke-width': 3 }, tempPanel);
  T(tempPanel, -172, -108, '1. FREQUENCY (minor)', { size: 19, weight: 800, anchor: 'middle', fill: '#FDBA74' });
  T(tempPanel, -172, -66, 'Particles gain kinetic energy\n→ move faster\n→ collide slightly more often', { size: 18, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB, lh: 28 });
  // Effect 2 box (MAIN!)
  E('rect', { x: 19, y: -144, width: 306, height: 158, rx: 16, fill: 'rgba(20,83,45,0.45)', stroke: '#56D69B', 'stroke-width': 3.5 }, tempPanel);
  T(tempPanel, 172, -108, '2. ENERGY ≥ Ea (MAIN!)', { size: 19, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(tempPanel, 172, -66, 'MUCH higher PROPORTION\nof collisions have E ≥ Ea\n→ far more successful / s!', { size: 18, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB, lh: 28 });
  // 10°C doubling ladder
  T(tempPanel, 0, 56, 'RULE OF THUMB: +10 °C ROUGHLY DOUBLES RATE', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const steps10 = [
    [-220, '20 °C', '0.5 g/min', '#38BDF8'],
    [0, '30 °C', '1.0 g/min', '#F5B731'],
    [220, '40 °C', '2.0 g/min', '#FF6B6B'],
  ];
  steps10.forEach(([cx, deg, rate, col], idx) => {
    E('rect', { x: cx - 86, y: 78, width: 172, height: 84, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 3 }, tempPanel);
    T(tempPanel, cx, 110, deg, { size: 22, weight: 800, anchor: 'middle', fill: col });
    T(tempPanel, cx, 144, rate, { size: 20, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });
    if (idx < 2) {
      arrow(tempPanel, cx + 92, 120, cx + 128, 120, { color: '#FFE45C', width: 4, head: 11 });
      T(tempPanel, cx + 110, 102, '×2', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    }
  });
  T(tempPanel, 0, 198, '20 °C → 40 °C = two 10 °C steps → 0.5 × 2 × 2 = 2.0 g/min!', { size: 17.5, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });

  // 7. SHOWPIECE: Catalyst Lower-Ea Tunnel Pathway ('catdef' & 'catprops')
  const catPanel = G(d.fg);
  E('rect', { x: -358, y: -242, width: 716, height: 484, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: '#56D69B', 'stroke-width': 4 }, catPanel);
  const catTitle = T(catPanel, 0, -198, 'FACTOR 5: CATALYST — LOWER Ea ALTERNATIVE PATHWAY', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Axes (y=115 is 0 kJ/mol? Let's map 100..440 cleanly: 410 -> -140, 320 -> -72, 250 -> -20, 150 -> 55)
  E('line', { x1: -265, y1: -158, x2: -265, y2: 108, stroke: '#94A3B8', 'stroke-width': 3.5 }, catPanel);
  E('line', { x1: -265, y1: 108, x2: 315, y2: 108, stroke: '#94A3B8', 'stroke-width': 3.5 }, catPanel);
  const cyLbl = T(catPanel, -316, -24, 'Energy (kJ/mol)', { size: 18, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });
  cyLbl.setAttribute('transform', 'rotate(-90 -316 -24)');
  // Y-axis numbers
  [[-140, '410', '#FF6B6B'], [-72, '320', '#56D69B'], [-20, '250', '#F8FAFC'], [55, '150', '#38BDF8']].forEach(([yy, txt, col]) => {
    T(catPanel, -274, yy + 6, txt, { size: 16.5, weight: 800, anchor: 'end', fill: col, font: FB });
    E('line', { x1: -265, y1: yy, x2: -257, y2: yy, stroke: col, 'stroke-width': 2.5 }, catPanel);
  });
  // Reactants & products guides
  E('line', { x1: -265, y1: -20, x2: 248, y2: -20, stroke: '#CBD5E1', 'stroke-width': 2, 'stroke-dasharray': '5 5', opacity: 0.55 }, catPanel);
  // Uncatalysed high curve: Reactants 250 (-20) -> Peak 410 (-140) -> Products 150 (55)
  E('path', { d: 'M-245,-20 L-160,-20 C-95,-20 -70,-140 -5,-140 C60,-140 85,55 145,55 L260,55', fill: 'none', stroke: '#FF6B6B', 'stroke-width': 5 }, catPanel);
  T(catPanel, -5, -152, 'Uncatalysed peak: 410', { size: 17, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  // Catalysed lower dashed tunnel: Peak 320 (-72)
  const catClip = E('clipPath', { id: 'crCatClip' }, defs());
  const catClipRect = E('rect', { x: -260, y: -160, width: 0, height: 240 }, catClip);
  const catTunnel = E('path', {
    d: 'M-245,-20 L-160,-20 C-95,-20 -70,-72 -5,-72 C60,-72 85,55 145,55 L260,55',
    fill: 'none', stroke: '#56D69B', 'stroke-width': 5.5, 'stroke-dasharray': '12 7', 'clip-path': 'url(#crCatClip)',
  }, catPanel);
  const catTunLbl = T(catPanel, 108, -86, 'Catalyst tunnel: 320!', { size: 17.5, weight: 800, fill: '#56D69B' });
  T(catPanel, -205, -34, 'Reactants', { size: 17, weight: 800, anchor: 'middle', fill: '#F8FAFC' });
  T(catPanel, 204, 82, 'Products', { size: 17, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  // Ea arrows
  const eaOrig = arrow(catPanel, -26, -20, -26, -138, { color: '#FF6B6B', width: 4, head: 12 });
  T(catPanel, -14, -104, 'Ea=160', { size: 16, weight: 800, anchor: 'start', fill: '#FCA5A5' });
  const eaCat = arrow(catPanel, 18, -20, 18, -70, { color: '#56D69B', width: 4.5, head: 12 });
  const eaCatLbl = T(catPanel, 6, -42, 'Ea=70', { size: 16, weight: 800, anchor: 'end', fill: '#56D69B' });
  // Locked ΔH arrow
  const catDhArr = arrow(catPanel, 238, -20, 238, 53, { color: '#FFE45C', width: 4.5, head: 12 });
  const catDhChip = chip(catPanel, 'ΔH = −100 LOCKED!', { size: 16.5, fill: '#713F12', stroke: '#FFE45C', sw: 2.5, color: '#FFE45C' });
  tr(catDhChip, 198, 136);
  T(catPanel, -120, 140, 'Peak −90 kJ/mol · Same reactants & products!', { size: 17.5, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });
  // Bottom dynamic readout bar
  E('rect', { x: -332, y: 164, width: 664, height: 62, rx: 13, fill: 'rgba(20,83,45,0.62)', stroke: '#56D69B', 'stroke-width': 2.5 }, catPanel);
  const catFoot1 = T(catPanel, 0, 191, 'Ea: 410 − 250 = 160 → Catalyst (−90): 320 − 250 = 70 kJ/mol!', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const catFoot2 = T(catPanel, 0, 215, 'ΔH = 150 − 250 = −100 kJ/mol (UNCHANGED!)', { size: 16.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  // 8. Enzyme activity vs temperature curve ('enzymes')
  const enzPanel = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.emerald, 'stroke-width': 4 }, enzPanel);
  T(enzPanel, 0, -172, 'ENZYMES — BIOLOGICAL PROTEIN CATALYSTS', { size: 22, weight: 800, anchor: 'middle', fill: '#56D69B' });
  E('line', { x1: -265, y1: -125, x2: -265, y2: 95, stroke: '#94A3B8', 'stroke-width': 3.5 }, enzPanel);
  E('line', { x1: -265, y1: 95, x2: 285, y2: 95, stroke: '#94A3B8', 'stroke-width': 3.5 }, enzPanel);
  T(enzPanel, 10, 128, 'Temperature (°C)', { size: 18, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });
  const eyLbl = T(enzPanel, -304, -15, 'Rate', { size: 18, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });
  eyLbl.setAttribute('transform', 'rotate(-90 -304 -15)');
  // Enzyme bell curve peaking around x=35 (37-40°C) then plunging at x=125 (>45°C)
  const enzPath = E('path', { d: 'M-250,86 C-160,68 -40,-102 35,-102 C78,-102 104,10 135,92 L250,92', fill: 'none', stroke: '#56D69B', 'stroke-width': 5.5, pathLength: 1 }, enzPanel);
  E('line', { x1: 35, y1: -102, x2: 35, y2: 95, stroke: '#FFE45C', 'stroke-width': 2.5, 'stroke-dasharray': '5 5' }, enzPanel);
  T(enzPanel, 35, -114, 'Optimum (~37–40 °C)', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const denChip = chip(enzPanel, 'DENATURED > 45 °C · NEVER "DIED"!', { size: 15.5, fill: '#7F1D1D', stroke: '#FF6B6B', sw: 2.5, color: '#FFE45C' });
  tr(denChip, 152, -18);
  E('rect', { x: -322, y: 146, width: 644, height: 50, rx: 12, fill: 'rgba(20,83,45,0.55)', stroke: '#56D69B', 'stroke-width': 2.5 }, enzPanel);
  T(enzPanel, 0, 178, 'Lower Ea · Not used up · High T permanently changes enzyme shape!', { size: 18.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });

  d.shot(0, { set: 'stage', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('h2i2') - 0.05, { set: 'stage', cast: { mole: { x: 205, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('wording') - 0.05, { conf: 'dr_patel', cast: { dr_patel: { x: 240, y: 455, s: 1.0, mood: 'deadpan' } } })
    .shot(at('concpress') - 0.05, { set: 'stage', cast: { mole: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('surface') - 0.05, { set: 'stage', cast: { rohan: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('temp') - 0.05, { conf: 'joule', cast: { joule: { x: 240, y: 440, s: 1.0, mood: 'smug' } } })
    .shot(at('catdef') - 0.05, { set: 'stage', cast: { joule: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('catprops') - 0.05, { set: 'stage', cast: { mole: { x: 205, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('enzymes') - 0.05, { conf: 'cell', cast: { cell: { x: 240, y: 440, s: 1.0, mood: 'happy' } } });

  d.pop(cDef, at('theory') + 0.06, end('theory') + 0.12, 780, 365);
  d.pop(bouncePanel, at('h2i2') + 0.05, end('h2i2') + 0.12, 780, 375);
  d.pop(wordComp, at('wording') + 0.06, end('wording') + 0.12, 785, 370);
  d.pop(concPanel, at('concpress') + 0.05, end('concpress') + 0.12, 780, 378);
  d.pop(surfPanel, at('surface') + 0.05, end('surface') + 0.12, 780, 375);
  d.pop(tempPanel, at('temp') + 0.05, end('temp') + 0.12, 785, 378);
  d.pop(catPanel, at('catdef') + 0.05, end('catprops') + 0.15, 780, 384);
  d.pop(enzPanel, at('enzymes') + 0.06, end('enzymes') + 0.2, 785, 375);

  return t => {
    d.upd(t);
    // Bounce panel animation
    if (t >= at('h2i2') - 0.05 && t <= end('h2i2') + 0.2) {
      const cyc = ((t - at('h2i2')) * 0.85) % 1;
      const dist = Math.abs(cyc - 0.5) * 2; // 1 -> 0 -> 1
      attr(failA, 'cx', -172 - 19 - dist * 78); attr(failA, 'cy', -16);
      attr(failB, 'cx', -172 + 19 + dist * 78); attr(failB, 'cy', -16);
      const s2 = ((t - at('h2i2')) * 0.65) % 1;
      const meet = clamp(s2 / 0.45);
      attr(sucA, 'cx', lerp(82, 154, meet)); attr(sucA, 'cy', -16);
      attr(sucB, 'cx', lerp(262, 190, meet)); attr(sucB, 'cy', -16);
      const flash = s2 >= 0.42 ? Math.max(0, 1 - (s2 - 0.42) / 0.35) : 0;
      op(hitGlow, flash);
      op(sucProd, s2 >= 0.44 ? 1 : 0.25);
    }
    // Particle density boxes
    if (t >= at('concpress') - 0.05 && t <= end('concpress') + 0.2) {
      boxLo.set('gas', t, 0.35);
      boxHi.set('gas', t, 0.35);
    }
    // Surface area cube explosion
    if (t >= at('surface') - 0.05 && t <= end('surface') + 0.2) {
      const spread = 0.6 + 0.4 * P(t, at('surface') + 0.3, 0.9, easeOut);
      powCubes.forEach(({ sq, bx, by }) => tr(sq, bx * spread, by * spread));
    }
    // Catalyst tunnel showpiece
    if (t >= at('catdef') - 0.05 && t <= end('catprops') + 0.25) {
      const pTun = P(t, mid('catdef', 0.2), 1.0, easeOut);
      attr(catClipRect, 'width', (530 * pTun).toFixed(1));
      eaOrig.set(P(t, at('catdef') + 0.15, 0.55, easeOut));
      eaCat.set(P(t, mid('catdef', 0.42), 0.55, easeOut));
      op(eaCatLbl, P(t, mid('catdef', 0.5), 0.3));
      op(catTunLbl, P(t, mid('catdef', 0.35), 0.3));
      catDhArr.set(P(t, mid('catdef', 0.55), 0.5, easeOut));
      op(catDhChip, P(t, mid('catdef', 0.65), 0.3, pop));
      const onProps = t >= at('catprops') - 0.05;
      setText(catTitle, onProps ? 'CATALYST RULES: PROPORTION ↑ · UNCHANGED · SPECIFIC' : 'FACTOR 5: CATALYST — LOWER Ea ALTERNATIVE PATHWAY');
      setText(catFoot1, onProps
        ? 'Raises PROPORTION exceeding Ea (NOT collision frequency!) · Chemically unchanged'
        : 'Ea: 410 − 250 = 160 → Catalyst (−90): 320 − 250 = 70 kJ/mol!');
      setText(catFoot2, onProps
        ? 'MnO₂ (H₂O₂)  ·  Iron (Haber)  ·  V₂O₅ (Contact)  ·  Pt/Rh (catalytic converters)'
        : 'ΔH = 150 − 250 = −100 kJ/mol (UNCHANGED!)');
    }
    // Enzyme curve draw
    if (t >= at('enzymes') - 0.05 && t <= end('enzymes') + 0.25) {
      const pe = P(t, at('enzymes') + 0.15, 1.1, easeOut);
      enzPath.setAttribute('stroke-dasharray', '1 1');
      enzPath.setAttribute('stroke-dashoffset', (1 - pe).toFixed(3));
      op(denChip, P(t, mid('enzymes', 0.45), 0.35, pop));
    }
  };
});
