/* Scene 5: Renewable vs non-renewable resources.
   Non-renewable + Animated Thermal Power Station Chain (Fuel -> Boiler -> Steam -> Turbine -> Generator) ->
   Fossil Combustion vs Nuclear Fission Comparison -> Solar & Wind (Spinning Turbine + "during operation") ->
   Hydro, Geothermal, Tidal/Wave, Biofuel 4-Tile Grid ->
   SHOWPIECE: Cosmic Origin Map (Sun -> Solar/Wind/Wave/Hydro/Biofuel vs Moon/Earth -> TIDAL & Earth Core -> Geothermal) ->
   Multi-Stage Efficiency (0.40 x 0.98 x 0.97 = 38%) + CHP (70-80%). */
scene('resources', S => {
  const { at, end, mid } = S;
  const d = sci11Director(S);

  d.add('room', sci11Room(d.bg));
  d.add('stage', sci11StageBg(d.bg));
  d.who('dr_patel'); d.who('mole'); d.who('joule'); d.who('cell');

  // 1. Non-Renewable + Animated Thermal Power Station Chain ('nonren')
  const chainPanel = G(d.fg);
  E('rect', { x: -358, y: -220, width: 716, height: 440, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: '#FF6B6B', 'stroke-width': 4 }, chainPanel);
  T(chainPanel, 0, -174, 'NON-RENEWABLE RESOURCES & THERMAL STATION CHAIN', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(chainPanel, 0, -142, 'Finite (fossil fuels: coal, oil, natural gas · nuclear: uranium-235)', { size: 17, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });
  const STAGES = [
    [-272, 'FUEL', 'Chem / Nuc', '#F59E0B'],
    [-136, 'BOILER', 'Heats water', '#FF6B5C'],
    [0, 'STEAM', 'High pressure', '#CBD5E1'],
    [136, 'TURBINE', 'Kinetic (spins)', '#34D399'],
    [272, 'GENERATOR', 'Electricity!', '#38BDF8'],
  ];
  const stBoxes = STAGES.map(([cx, t1, t2, col], i) => {
    const g = G(chainPanel); tr(g, cx, -12);
    E('rect', { x: -58, y: -58, width: 116, height: 116, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 3 }, g);
    T(g, 0, -14, t1, { size: 16, weight: 800, anchor: 'middle', fill: col });
    T(g, 0, 16, t2, { size: 13.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });
    if (i < STAGES.length - 1) arrow(chainPanel, cx + 60, -12, cx + 76, -12, { color: '#FFE45C', width: 4, head: 11 });
    return g;
  });
  // Animated spinning turbine wheel icon below TURBINE box
  const turbWheel = G(chainPanel); tr(turbWheel, 136, 98);
  for (let i = 0; i < 6; i++) {
    const a = i * 60;
    E('rect', { x: -4, y: -28, width: 8, height: 28, rx: 3, fill: '#34D399', transform: `rotate(${a})` }, turbWheel);
  }
  E('circle', { r: 8, fill: '#FFE45C' }, turbWheel);
  T(chainPanel, -96, 102, 'Same chain for coal, oil, gas & nuclear!', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(chainPanel, 0, 168, 'Generator converts spinning turbine KE → electrical energy!', { size: 17.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  // 2. Fossil Combustion vs Nuclear Fission ('nuc')
  const nucComp = sci11Compare(d.fg,
    { title: 'FOSSIL FUELS (COMBUSTION)', col: '#FF6B6B', body: '**+ Reliable** (24/7), high density\n\n**− Finite** supply\n**− CO₂** (greenhouse gas)\n**− SO₂** (acid rain) & mining' },
    { title: 'NUCLEAR (FISSION, NOT BURNING)', col: '#A78BFA', body: '**+ Reliable**, huge density, **very low CO₂**\n\nSplits **uranium-235** nuclei\n**− Radioactive waste** (long half-life)\n**− High build cost** & accident risk' },
    { w: 724 });

  // 3. Solar & Wind ('ren1')
  const ren1Panel = G(d.fg);
  E('rect', { x: -358, y: -215, width: 716, height: 430, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.emerald, 'stroke-width': 4 }, ren1Panel);
  T(ren1Panel, 0, -170, 'RENEWABLES PART 1 — SOLAR & WIND', { size: 22, weight: 800, anchor: 'middle', fill: '#56D69B' });
  // Left: Solar
  E('rect', { x: -330, y: -134, width: 318, height: 264, rx: 16, fill: 'rgba(255,255,255,0.05)', stroke: '#FBBF24', 'stroke-width': 2.5 }, ren1Panel);
  T(ren1Panel, -171, -98, 'SOLAR ENERGY', { size: 20, weight: 800, anchor: 'middle', fill: '#FBBF24' });
  T(ren1Panel, -310, -56, '• Solar PV cells: light → electricity', { size: 16.5, weight: 700, fill: '#F8FAFC', font: FB });
  T(ren1Panel, -310, -24, '• Solar thermal: Sun heats water', { size: 16.5, weight: 700, fill: '#F8FAFC', font: FB });
  T(ren1Panel, -310, 18, '+ Free fuel · zero CO₂ in operation', { size: 16, weight: 700, fill: '#56D69B', font: FB });
  T(ren1Panel, -310, 50, '− Daylight only · intermittent', { size: 16, weight: 700, fill: '#FCA5A5', font: FB });
  T(ren1Panel, -310, 82, '− Needs energy storage', { size: 16, weight: 700, fill: '#FCA5A5', font: FB });
  // Right: Wind with spinning rotor
  E('rect', { x: 12, y: -134, width: 318, height: 264, rx: 16, fill: 'rgba(255,255,255,0.05)', stroke: '#38BDF8', 'stroke-width': 2.5 }, ren1Panel);
  T(ren1Panel, 171, -98, 'WIND TURBINES', { size: 20, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  // Mini animated wind turbine on right edge
  E('line', { x1: 274, y1: -34, x2: 274, y2: 76, stroke: '#CBD5E1', 'stroke-width': 6, 'stroke-linecap': 'round' }, ren1Panel);
  const rotor = G(ren1Panel); tr(rotor, 274, -34);
  for (let i = 0; i < 3; i++) E('path', { d: 'M0,0 L-5,-44 L5,-44 Z', fill: '#E2E8F0', transform: `rotate(${i * 120})` }, rotor);
  E('circle', { r: 6, fill: '#38BDF8' }, rotor);
  T(ren1Panel, 28, -56, '+ Free fuel · renewable', { size: 16, weight: 700, fill: '#56D69B', font: FB });
  T(ren1Panel, 28, -24, '+ Zero CO₂ in operation', { size: 16, weight: 700, fill: '#56D69B', font: FB });
  T(ren1Panel, 28, 18, '− Intermittent (weather)', { size: 16, weight: 700, fill: '#FCA5A5', font: FB });
  T(ren1Panel, 28, 50, '− Visual & noise impact', { size: 16, weight: 700, fill: '#FCA5A5', font: FB });
  const opChip = chip(ren1Panel, 'EXAM TIP: Say "zero CO₂ DURING OPERATION" — building still has impact!', { size: 15, fill: '#0F2433', stroke: SCI11.gold, sw: 2.5, color: '#FFE45C' });
  tr(opChip, 0, 168);

  // 4. Hydro, Geothermal, Tidal/Wave, Biofuel ('ren2')
  const ren2Panel = G(d.fg);
  E('rect', { x: -358, y: -222, width: 716, height: 444, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.accent, 'stroke-width': 4 }, ren2Panel);
  T(ren2Panel, 0, -178, 'RENEWABLES PART 2 — HYDRO, GEO, TIDAL & BIOFUEL', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const R2 = [
    [-170, -72, 'HYDROELECTRIC', '+ Very reliable, fast start-up (GPE)\n− Needs valleys, floods land', '#38BDF8'],
    [170, -72, 'GEOTHERMAL', '+ Reliable (hot underground rocks)\n− Geologically active areas only', '#FF8A3D'],
    [-170, 96, 'TIDAL & WAVE', '+ Tides very predictable\n− High barrage cost, habitat impact', '#A78BFA'],
    [170, 96, 'BIOFUEL', '+ Carbon-neutral IF replanted\n− Uses farmland, emits CO₂ burned', '#56D69B'],
  ];
  const r2Tiles = R2.map(([cx, cy, h, b, col]) => {
    const g = G(ren2Panel); tr(g, cx, cy);
    E('rect', { x: -160, y: -68, width: 320, height: 136, rx: 16, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.5 }, g);
    T(g, 0, -34, h, { size: 19, weight: 800, anchor: 'middle', fill: col });
    b.split('\n').forEach((ln, k) => T(g, -144, 6 + k * 34, ln, { size: 15.5, weight: 700, fill: k === 0 ? '#E2E8F0' : '#FCA5A5', font: FB }));
    return g;
  });

  // 5. SHOWPIECE: Cosmic Origin Map — Sun vs Moon/Earth ('origin')
  const origPanel = G(d.fg);
  E('rect', { x: -358, y: -236, width: 716, height: 472, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.gold, 'stroke-width': 4 }, origPanel);
  T(origPanel, 0, -196, 'ULTIMATE SOURCE — SUN vs EXCEPTIONS (beyond 4PH1)', { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left: SUN box
  E('rect', { x: -332, y: -158, width: 356, height: 368, rx: 18, fill: 'rgba(245,158,11,0.12)', stroke: '#FBBF24', 'stroke-width': 3 }, origPanel);
  const bigSun = sun(origPanel, 38); tr(bigSun, -154, -90);
  T(origPanel, -154, -22, 'DRIVEN BY THE SUN', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  [
    ['Solar', 'direct sunlight'],
    ['Wind & Wave', 'Sun heats air → wind'],
    ['Hydroelectric', 'Sun drives water cycle'],
    ['Biofuel', 'Sun → photosynthesis'],
  ].forEach(([k, v], i) => {
    const y = 18 + i * 44;
    E('rect', { x: -314, y: y - 16, width: 320, height: 36, rx: 8, fill: 'rgba(15,23,42,0.8)' }, origPanel);
    T(origPanel, -302, y + 7, k, { size: 15.5, weight: 800, fill: '#FBBF24' });
    T(origPanel, -172, y + 7, v, { size: 14.5, weight: 600, fill: '#F8FAFC', font: FB });
  });

  // Right: NOT FROM THE SUN exceptions!
  const excBox = G(origPanel);
  E('rect', { x: 40, y: -158, width: 292, height: 368, rx: 18, fill: 'rgba(127,29,29,0.28)', stroke: '#FF6B6B', 'stroke-width': 3 }, excBox);
  T(excBox, 186, -120, 'NOT FROM THE SUN!', { size: 19, weight: 800, anchor: 'middle', fill: '#FF6B6B' });
  // Moon + Earth icon for TIDAL
  E('circle', { cx: 148, cy: -62, r: 22, fill: ball('#38BDF8', '#1D4ED8') }, excBox);
  E('circle', { cx: 224, cy: -62, r: 14, fill: ball('#E2E8F0', '#94A3B8') }, excBox);
  E('rect', { x: 56, y: -24, width: 260, height: 84, rx: 12, fill: 'rgba(15,23,42,0.88)', stroke: '#A78BFA', 'stroke-width': 2.5 }, excBox);
  T(excBox, 186, 6, '★ TIDAL ENERGY', { size: 18, weight: 800, anchor: 'middle', fill: '#C4B5FD' });
  T(excBox, 186, 32, "Moon's gravity +", { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(excBox, 186, 52, "Earth's rotation!", { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });
  // Geothermal & Nuclear
  E('rect', { x: 56, y: 74, width: 260, height: 58, rx: 12, fill: 'rgba(15,23,42,0.88)', stroke: '#FF8A3D', 'stroke-width': 2 }, excBox);
  T(excBox, 186, 98, 'GEOTHERMAL', { size: 16, weight: 800, anchor: 'middle', fill: '#FF8A3D' });
  T(excBox, 186, 120, 'Radioactive decay in Earth', { size: 14, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  E('rect', { x: 56, y: 144, width: 260, height: 52, rx: 12, fill: 'rgba(15,23,42,0.88)', stroke: '#F472B6', 'stroke-width': 2 }, excBox);
  T(excBox, 186, 168, 'NUCLEAR', { size: 16, weight: 800, anchor: 'middle', fill: '#F472B6' });
  T(excBox, 186, 188, 'Uranium-235 atomic nuclei', { size: 14, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });

  // 6. Multi-Stage Efficiency & CHP ('stages')
  const stgPanel = G(d.fg);
  E('rect', { x: -358, y: -215, width: 716, height: 430, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.gold, 'stroke-width': 4 }, stgPanel);
  T(stgPanel, 0, -168, 'STAGE EFFICIENCY & CHP (beyond 4PH1)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(stgPanel, 0, -124, 'Multiply stage efficiencies as DECIMALS:   η_total = η₁ × η₂ × η₃', { size: 19, weight: 700, anchor: 'middle', fill: '#38BDF8', font: FB });
  // 3 stage boxes
  [
    [-232, 'Power station', '40% → 0.40', '#F59E0B'],
    [0, 'Transformer', '98% → 0.98', '#38BDF8'],
    [232, 'Cables', '97% → 0.97', '#A78BFA'],
  ].forEach(([cx, h, b, col]) => {
    E('rect', { x: cx - 96, y: -90, width: 192, height: 86, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.5 }, stgPanel);
    T(stgPanel, cx, -54, h, { size: 18, weight: 800, anchor: 'middle', fill: col });
    T(stgPanel, cx, -22, b, { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  });
  T(stgPanel, -116, -40, '×', { size: 30, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(stgPanel, 116, -40, '×', { size: 30, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const totChip = chip(stgPanel, 'Overall = 0.40 × 0.98 × 0.97 ≈ 0.38 = 38%  (< EVERY STAGE!)', { size: 17.5, fill: '#0C4A6E', stroke: '#38BDF8', sw: 2.5, color: '#FFFFFF' });
  tr(totChip, 0, 44);
  const chpBox = G(stgPanel);
  E('rect', { x: -326, y: 94, width: 652, height: 92, rx: 16, fill: 'rgba(20,83,45,0.58)', stroke: '#56D69B', 'stroke-width': 3 }, chpBox);
  T(chpBox, 0, 128, 'COMBINED HEAT & POWER (CHP) BOOST:', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(chpBox, 0, 162, 'Reuses "waste" heat for local buildings → 70–80% useful efficiency!', { size: 18, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  d.shot(0, { set: 'stage', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('nuc') - 0.05, { set: 'stage', cast: { mole: { x: 205, y: 475, s: 0.96, mood: 'smug' } } })
    .shot(at('ren1') - 0.05, { set: 'stage', cast: { joule: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('ren2') - 0.05, { conf: 'cell', cast: { cell: { x: 240, y: 440, s: 1.0, mood: 'happy' } } })
    .shot(at('origin') - 0.05, { set: 'stage', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'smug' } } })
    .shot(at('stages') - 0.05, { conf: 'joule', cast: { joule: { x: 240, y: 440, s: 1.0, mood: 'happy' } } });

  d.pop(chainPanel, at('nonren') + 0.05, end('nonren') + 0.2, 780, 378);
  d.pop(nucComp, at('nuc') + 0.06, end('nuc') + 0.2, 780, 375);
  d.pop(ren1Panel, at('ren1') + 0.05, end('ren1') + 0.2, 780, 375);
  d.pop(ren2Panel, at('ren2') + 0.05, end('ren2') + 0.2, 785, 378);
  d.pop(origPanel, at('origin') + 0.05, end('origin') + 0.25, 780, 382);
  d.pop(stgPanel, at('stages') + 0.05, end('stages') + 0.3, 785, 375);

  return t => {
    d.upd(t);
    if (t >= at('nonren') - 0.05 && t <= end('nonren') + 0.3) {
      const f = clamp((t - at('nonren')) / Math.max(1, end('nonren') - at('nonren')));
      stBoxes.forEach((b, i) => op(b, clamp(f * 6.5 - i)));
      tr(turbWheel, 136, 98, 1, (t * 140) % 360);
    }
    if (t >= at('ren1') - 0.05 && t <= end('ren1') + 0.3) {
      tr(rotor, 274, -34, 1, (t * 95) % 360);
      op(opChip, P(t, mid('ren1', 0.52), 0.35, pop));
    }
    if (t >= at('ren2') && t <= end('ren2') + 0.3) {
      const f = clamp((t - at('ren2')) / Math.max(1, end('ren2') - at('ren2')));
      r2Tiles.forEach((tl, i) => op(tl, clamp(f * 4.8 - i)));
    }
    if (t >= at('origin') - 0.05 && t <= end('origin') + 0.3) {
      bigSun.upd(t);
      op(excBox, P(t, mid('origin', 0.38), 0.45, pop));
    }
    if (t >= at('stages') && t <= end('stages') + 0.35) {
      op(totChip, P(t, mid('stages', 0.22), 0.35, pop));
      op(chpBox, P(t, mid('stages', 0.56), 0.4, pop));
    }
  };
});
