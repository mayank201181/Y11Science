/* Scene 1: Ionic bonding & giant ionic lattices.
   SHOWPIECE 1A: Animated NaCl Dot-and-Cross Electron Transfer (Na 2,8,1 dot -> Cl 2,8,7 crosses -> [Na]+ [Cl]-).
   SHOWPIECE 1B: Animated Solid vs Molten/Aqueous Ionic Conductivity Switch with live circuit (cellSym, bulbSym, wire)
   and slamming FREE IONS, NOT ELECTRONS! stamp. Plus Charge-Balance Formula Board, MgO vs NaCl Coulomb comparison,
   Salt vs Sugar solution compare, and Brittleness/Solubility diagram. */
scene('ionic', S => {
  const { at, end, mid } = S;
  const d = sci11Director(S);

  d.add('room', sci11Room(d.bg));
  d.add('stage', sci11StageBg(d.bg));
  d.who('rohan'); d.who('dr_patel'); d.who('mole'); d.who('joule'); d.who('cell');

  // 1. Definition card ('def')
  const cDef = sci11Card(d.fg,
    '**IONIC BONDING:** strong **electrostatic attraction** between **oppositely charged ions**.\n• Metal loses e⁻ → positive **cation** (+)\n• Non-metal gains e⁻ → negative **anion** (−)\n• Electron **transfer** makes the ions; the **attraction** is the bond',
    { w: 710, size: 24, tab: 'IONIC BONDING', tabCol: '#0F766E', stroke: SCI11.accent, boldFill: '#FFE45C' });

  // 2. SHOWPIECE 1A: Animated NaCl Dot-and-Cross Electron Transfer ('dnc')
  const dncG = G(d.fg);
  E('rect', { x: -355, y: -232, width: 710, height: 464, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.violet, 'stroke-width': 4 }, dncG);
  T(dncG, 0, -186, 'DOT-AND-CROSS DIAGRAM — NaCl (OUTER SHELLS ONLY)', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const naX = -175, clX = 175, cY = -12;
  // Sodium atom/ion shells + square brackets
  const naOuter = E('circle', { cx: naX, cy: cY, r: 84, fill: 'none', stroke: '#38BDF8', 'stroke-width': 2.5, 'stroke-dasharray': '7 5' }, dncG);
  E('circle', { cx: naX, cy: cY, r: 54, fill: 'none', stroke: '#38BDF8', 'stroke-width': 3 }, dncG);
  // 8 inner full-shell dots on Na (2nd shell)
  for (let i = 0; i < 8; i++) {
    const a = i * TAU / 8;
    E('circle', { cx: naX + Math.cos(a) * 54, cy: cY + Math.sin(a) * 54, r: 5, fill: '#38BDF8' }, dncG);
  }
  T(dncG, naX, cY + 10, 'Na', { size: 32, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  const naBrk = G(dncG);
  E('path', { d: `M${naX - 66},${cY - 70} L${naX - 78},${cY - 70} L${naX - 78},${cY + 70} L${naX - 66},${cY + 70} M${naX + 66},${cY - 70} L${naX + 78},${cY - 70} L${naX + 78},${cY + 70} L${naX + 66},${cY + 70}`, fill: 'none', stroke: '#56D69B', 'stroke-width': 4 }, naBrk);
  T(naBrk, naX + 94, cY - 56, '+', { size: 36, weight: 800, anchor: 'middle', fill: '#56D69B' });

  // Chlorine atom/ion outer shell + 7 crosses
  E('circle', { cx: clX, cy: cY, r: 84, fill: 'none', stroke: '#A78BFA', 'stroke-width': 3 }, dncG);
  T(dncG, clX, cY + 10, 'Cl', { size: 32, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  const crossAngles = [-Math.PI / 2, -Math.PI / 4, 0, Math.PI / 4, Math.PI / 2, 3 * Math.PI / 4, -3 * Math.PI / 4];
  crossAngles.forEach(a => {
    const cx = clX + Math.cos(a) * 84, cy = cY + Math.sin(a) * 84;
    E('path', { d: `M${cx - 6},${cy - 6} L${cx + 6},${cy + 6} M${cx + 6},${cy - 6} L${cx - 6},${cy + 6}`, stroke: '#FB7185', 'stroke-width': 3.5, 'stroke-linecap': 'round' }, dncG);
  });
  const clBrk = G(dncG);
  E('path', { d: `M${clX - 96},${cY - 96} L${clX - 108},${cY - 96} L${clX - 108},${cY + 96} L${clX - 96},${cY + 96} M${clX + 96},${cY - 96} L${clX + 108},${cY - 96} L${clX + 108},${cY + 96} L${clX + 96},${cY + 96}`, fill: 'none', stroke: '#38BDF8', 'stroke-width': 4 }, clBrk);
  T(clBrk, clX + 124, cY - 78, '−', { size: 40, weight: 800, anchor: 'middle', fill: '#38BDF8' });

  // Dashed transfer arc + flying amber dot electron
  E('path', { d: `M${naX + 84},${cY} Q0,-142 ${clX - 84},${cY}`, fill: 'none', stroke: '#FFE45C', 'stroke-width': 3.5, 'stroke-dasharray': '8 6' }, dncG);
  T(dncG, 0, -124, '1 electron transfers  (• = Na,  × = Cl)', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const flyDot = G(dncG);
  E('circle', { r: 20, fill: glow('#FFE45C') }, flyDot);
  E('circle', { r: 9, fill: '#FFE45C', stroke: '#0F172A', 'stroke-width': 2 }, flyDot);

  const naSub = T(dncG, naX, 122, 'Na  (2,8,1)', { size: 22, weight: 800, anchor: 'middle', fill: '#E2E8F0' });
  const clSub = T(dncG, clX, 122, 'Cl  (2,8,7)', { size: 22, weight: 800, anchor: 'middle', fill: '#E2E8F0' });
  const dncFoot = chip(dncG, 'Strong electrostatic attraction between Na⁺ and Cl⁻', { size: 19, fill: '#14532D', stroke: '#56D69B', sw: 2.5, color: '#FFFFFF' });
  tr(dncFoot, 0, 178);

  // 3. Charge-Balance Formula Board ('form')
  const formG = G(d.fg);
  E('rect', { x: -355, y: -232, width: 710, height: 464, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.gold, 'stroke-width': 4 }, formG);
  T(formG, 0, -186, 'IONIC FORMULAE — BALANCE TOTAL CHARGE TO ZERO', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Group pills row
  const grpPills = [
    [-255, 'Grp 1 → +1', '#38BDF8'],
    [-85, 'Grp 2 → +2', '#56D69B'],
    [85, 'Grp 6 → −2', '#F5B731'],
    [255, 'Grp 7 → −1', '#FB7185'],
  ];
  grpPills.forEach(([x, txt, col]) => {
    const p = chip(formG, txt, { size: 18, w: 152, h: 42, fill: 'rgba(255,255,255,0.07)', stroke: col, sw: 2.5, color: col });
    tr(p, x, -130);
  });
  const fRows = [
    ['NaCl', 'Na⁺ (+1) + Cl⁻ (−1) = 0', 'Ratio 1 : 1', '#38BDF8', -58],
    ['MgF₂', 'Mg²⁺ (+2) + 2 F⁻ (−2) = 0', 'Ratio 1 : 2', '#56D69B', 8],
    ['Al₂O₃', '2 Al³⁺ (+6) + 3 O²⁻ (−6) = 0', 'Ratio 2 : 3', '#F5B731', 74],
    ['Ca₃N₂', '3 Ca²⁺ (+6) + 2 N³⁻ (−6) = 0', 'Ratio 3 : 2', '#A78BFA', 140],
  ].map(([fml, calc, rat, col, y]) => {
    const r = G(formG);
    E('rect', { x: -328, y: y - 26, width: 656, height: 54, rx: 12, fill: 'rgba(255,255,255,0.05)', stroke: col, 'stroke-width': 2 }, r);
    T(r, -304, y + 8, fml, { size: 24, weight: 800, fill: col });
    T(r, -182, y + 8, calc, { size: 20, weight: 700, fill: '#FFFFFF', font: FB });
    T(r, 308, y + 8, rat, { size: 19, weight: 800, anchor: 'end', fill: '#FFE45C' });
    return r;
  });
  const noMol = chip(formG, 'GIANT LATTICES OF IONS — NEVER SAY "IONIC MOLECULES"!', { size: 17.5, fill: '#7F1D1D', stroke: '#FF6B6B', sw: 2.5, color: '#FFE45C' });
  tr(noMol, 0, 196);

  // 4. Giant Ionic Lattice & MgO vs NaCl Coulomb Charge-Product ('mgo')
  const mgoG = G(d.fg);
  E('rect', { x: -355, y: -232, width: 710, height: 464, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.sky, 'stroke-width': 4 }, mgoG);
  T(mgoG, 0, -186, 'GIANT IONIC LATTICE — WHY MgO MELTS HIGHER THAN NaCl', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const drawLatticeBox = (cx, title, posLbl, negLbl, prod, mpTxt, col, barF) => {
    const g = G(mgoG);
    E('rect', { x: cx - 156, y: -148, width: 312, height: 326, rx: 16, fill: 'rgba(255,255,255,0.05)', stroke: col, 'stroke-width': 3 }, g);
    T(g, cx, -112, title, { size: 23, weight: 800, anchor: 'middle', fill: col });
    // 3x3 alternating ion lattice
    for (let r = 0; r < 3; r++) {
      for (let c = 0; c < 3; c++) {
        const ix = cx - 72 + c * 72, iy = -62 + r * 54;
        if (c < 2) E('line', { x1: ix + 18, y1: iy, x2: ix + 54, y2: iy, stroke: col, 'stroke-width': 2.5, 'stroke-dasharray': '4 3', opacity: 0.7 }, g);
        if (r < 2) E('line', { x1: ix, y1: iy + 18, x2: ix, y2: iy + 36, stroke: col, 'stroke-width': 2.5, 'stroke-dasharray': '4 3', opacity: 0.7 }, g);
        const isPos = (r + c) % 2 === 0;
        E('circle', { cx: ix, cy: iy, r: isPos ? 18 : 21, fill: isPos ? '#0369A1' : '#6D28D9', stroke: '#FFFFFF', 'stroke-width': 2 }, g);
        T(g, ix, iy + 6, isPos ? posLbl : negLbl, { size: 13.5, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
      }
    }
    T(g, cx, 98, prod, { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    // Strength bar
    E('rect', { x: cx - 120, y: 114, width: 240, height: 18, rx: 9, fill: '#0F172A', stroke: '#334155', 'stroke-width': 2 }, g);
    const fillB = E('rect', { x: cx - 120, y: 114, width: 240 * barF, height: 18, rx: 9, fill: col }, g);
    T(g, cx, 160, mpTxt, { size: 18.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
    return fillB;
  };
  drawLatticeBox(-172, 'NaCl  (1+ / 1−)', 'Na⁺', 'Cl⁻', 'Charge product:  1 × 1 = 1', 'High MP (801 °C)', '#38BDF8', 0.38);
  const mgoBar = drawLatticeBox(172, 'MgO  (2+ / 2−)', 'Mg²⁺', 'O²⁻', 'Charge product:  2 × 2 = 4!', 'MUCH higher MP (Super-Glue!)', '#F5B731', 0.96);
  T(mgoG, 0, 206, 'Double ionic charges → stronger electrostatic forces → more energy to melt!', { size: 16, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  // 5. SHOWPIECE 1B: Animated Solid vs Molten/Aqueous Ionic Conductivity Switch ('cond1' + 'cond2')
  const condG = G(d.fg);
  E('rect', { x: -355, y: -238, width: 710, height: 476, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.accent, 'stroke-width': 4 }, condG);
  T(condG, 0, -196, 'IONIC CONDUCTIVITY SWITCH — SOLID vs MOLTEN / AQUEOUS', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Top circuit: cellSym, bulbSym, wires dipping into beaker electrodes
  const wLoop = wire(condG, [
    [-210, -110], [-210, -148], [210, -148], [210, -110],
  ], { color: '#CBD5E1', dotColor: '#FFE45C', spacing: 44, on: 0 });
  const cellS = cellSym(condG, { cells: 2 }); tr(cellS, -95, -148, 0.72);
  const bulbS = bulbSym(condG); tr(bulbS, 100, -148, 0.84);
  const bulbLbl = T(condG, 248, -140, 'OFF', { size: 22, weight: 800, anchor: 'start', fill: '#FF6B6B' });

  // Beaker + two graphite electrodes
  const bk = beaker(condG, 360, 198, { level: 0.78, liquid: '#0EA5E9', opacity: 0.22, marks: false });
  tr(bk, 0, -2);
  // Electrodes
  E('rect', { x: -136, y: -112, width: 22, height: 174, rx: 5, fill: '#475569', stroke: '#94A3B8', 'stroke-width': 2.5 }, condG);
  E('rect', { x: 114, y: -112, width: 22, height: 174, rx: 5, fill: '#475569', stroke: '#94A3B8', 'stroke-width': 2.5 }, condG);
  E('line', { x1: -210, y1: -110, x2: -125, y2: -110, stroke: '#CBD5E1', 'stroke-width': 4 }, condG);
  E('line', { x1: 125, y1: -110, x2: 210, y2: -110, stroke: '#CBD5E1', 'stroke-width': 4 }, condG);
  T(condG, -125, -80, '−', { size: 26, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(condG, 125, -80, '+', { size: 26, weight: 800, anchor: 'middle', fill: '#FB7185' });

  // 12 Na+ / Cl- ions inside beaker (solid grid -> mobile drifting to opposite electrodes!)
  const ions = [];
  for (let r = 0; r < 3; r++) {
    for (let c = 0; c < 4; c++) {
      const isPos = (r + c) % 2 === 0;
      const g = G(condG);
      E('circle', { r: isPos ? 15 : 17, fill: isPos ? '#38BDF8' : '#A78BFA', stroke: '#0F172A', 'stroke-width': 2 }, g);
      T(g, 0, 5, isPos ? 'Na⁺' : 'Cl⁻', { size: 12, weight: 800, anchor: 'middle', fill: '#0F172A' });
      const sx = -72 + c * 48, sy = -34 + r * 40;
      ions.push({ g, isPos, sx, sy, ph: (r * 4 + c) * 0.85 });
    }
  }

  // State toggle pill on bottom of beaker
  const stateChip = chip(condG, 'STATE: SOLID — IONS FIXED IN LATTICE!', { size: 18, w: 510, h: 42, fill: '#7F1D1D', stroke: '#FF6B6B', sw: 3, color: '#FFFFFF' });
  tr(stateChip, 0, 134);
  const ionStamp = sci11Stamp(condG, 'FREE IONS, NOT ELECTRONS!', '#EF4444');
  tr(ionStamp, 0, 198, 0.44);

  // 6. Salt vs Sugar Solution compare ('sugar')
  const sugCmp = sci11Compare(d.fg,
    { title: 'SUGAR SOLUTION (COVALENT)', col: SCI11.bad, body: '• Dissolves into **neutral molecules**\n• **Zero free ions** or delocalised electrons\n• No mobile charge carriers → **DOES NOT CONDUCT**' },
    { title: 'SALT SOLUTION (NaCl aq)', col: SCI11.good, body: '• Lattice dissociates into **Na⁺ and Cl⁻ ions**\n• **Free-moving ions** drift to electrodes\n• Mobile charge carriers → **CONDUCTS!**' },
    { w: 720 });

  // 7. Brittleness & Water Solubility ('brit')
  const britG = G(d.fg);
  E('rect', { x: -355, y: -222, width: 710, height: 444, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.emerald, 'stroke-width': 4 }, britG);
  T(britG, 0, -176, 'WHY IONIC CRYSTALS ARE BRITTLE & SOLUBLE IN WATER', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Left box: Brittleness shifting layers
  E('rect', { x: -332, y: -138, width: 324, height: 324, rx: 16, fill: 'rgba(239,68,68,0.12)', stroke: '#FB7185', 'stroke-width': 2.5 }, britG);
  T(britG, -170, -104, 'BRITTLE  (LIKE CHARGES REPEL)', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FB7185' });
  const topRow = G(britG);
  const botRow = G(britG);
  for (let i = 0; i < 4; i++) {
    const x = -254 + i * 56;
    // Top row: + - + -
    const tPos = i % 2 === 0;
    E('circle', { cx: x, cy: -34, r: 22, fill: tPos ? '#38BDF8' : '#A78BFA', stroke: '#0F172A', 'stroke-width': 2 }, topRow);
    T(topRow, x, -26, tPos ? '+' : '−', { size: 24, weight: 800, anchor: 'middle', fill: '#0F172A' });
    // Bottom row: - + - +
    const bPos = i % 2 === 1;
    E('circle', { cx: x, cy: 20, r: 22, fill: bPos ? '#38BDF8' : '#A78BFA', stroke: '#0F172A', 'stroke-width': 2 }, botRow);
    T(botRow, x, 28, bPos ? '+' : '−', { size: 24, weight: 800, anchor: 'middle', fill: '#0F172A' });
  }
  const repelLbl = T(britG, -170, 96, '+ meets +  →  REPELS & SHATTERS!', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(britG, -170, 134, 'Force shifts a layer by 1 ion:\nlike charges align & crack!', { size: 17, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });

  // Right box: Solubility in polar water
  E('rect', { x: 10, y: -138, width: 322, height: 324, rx: 16, fill: 'rgba(56,189,248,0.12)', stroke: '#38BDF8', 'stroke-width': 2.5 }, britG);
  T(britG, 171, -104, 'SOLUBLE IN POLAR WATER', { size: 18, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  E('circle', { cx: 171, cy: -8, r: 28, fill: '#38BDF8', stroke: '#FFFFFF', 'stroke-width': 3 }, britG);
  T(britG, 171, 2, 'Na⁺', { size: 22, weight: 800, anchor: 'middle', fill: '#0F172A' });
  for (let i = 0; i < 4; i++) {
    const a = i * Math.PI / 2 + Math.PI / 4;
    const wx = 171 + Math.cos(a) * 68, wy = -8 + Math.sin(a) * 68;
    const wm = molH2O(britG, 13); tr(wm, wx, wy, 1, (a * 180 / Math.PI) + 90);
  }
  T(britG, 171, 114, 'Polar H₂O molecules attract\nand pull ions free from lattice!', { size: 17.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });

  d.shot(0, { set: 'room', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('dnc') - 0.05, { set: 'stage', cast: { mole: { x: 205, y: 475, s: 0.96, mood: 'smug' } } })
    .shot(at('form') - 0.05, { set: 'stage', cast: { mole: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('mgo') - 0.05, { set: 'stage', cast: { joule: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('cond1') - 0.05, { set: 'stage', cast: { rohan: { x: 205, y: 495, s: 0.95, mood: 'shock' } } })
    .shot(at('cond2') - 0.05, { conf: 'mole', cast: { mole: { x: 245, y: 440, s: 1.0, mood: 'smug' } } })
    .shot(at('sugar') - 0.05, { set: 'room', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('brit') - 0.05, { set: 'stage', cast: { cell: { x: 205, y: 475, s: 0.96, mood: 'happy' } } });

  d.shake(at('cond2') + 0.55, 8);
  d.pop(cDef, at('def') + 0.06, end('def') + 0.2, 780, 365);
  d.pop(dncG, at('dnc') + 0.05, end('dnc') + 0.2, 780, 385);
  d.pop(formG, at('form') + 0.05, end('form') + 0.2, 780, 385);
  d.pop(mgoG, at('mgo') + 0.05, end('mgo') + 0.2, 780, 385);
  d.pop(condG, at('cond1') + 0.05, end('cond2') + 0.2, 780, 388);
  d.pop(sugCmp, at('sugar') + 0.06, end('sugar') + 0.2, 780, 375);
  d.pop(britG, at('brit') + 0.06, end('brit') + 0.3, 780, 385);

  return t => {
    d.upd(t);
    // Animate NaCl Dot-and-Cross
    if (t >= at('dnc') && t <= end('dnc') + 0.3) {
      const u = ease(clamp((t - mid('dnc', 0.28)) / 2.2));
      const x0 = naX + 84, y0 = cY, cx = 0, cy = -142, x1 = clX - 84, y1 = cY;
      const ex = (1 - u) * (1 - u) * x0 + 2 * (1 - u) * u * cx + u * u * x1;
      const ey = (1 - u) * (1 - u) * y0 + 2 * (1 - u) * u * cy + u * u * y1;
      tr(flyDot, ex, ey);
      op(naOuter, 1 - u * 0.72);
      op(naBrk, clamp((u - 0.75) * 4));
      op(clBrk, clamp((u - 0.75) * 4));
      setText(naSub, u > 0.8 ? 'Na⁺  (2,8)  ✓' : 'Na  (2,8,1)');
      setText(clSub, u > 0.8 ? 'Cl⁻  (2,8,8)  ✓' : 'Cl  (2,8,7)');
      attr(naSub, 'fill', u > 0.8 ? '#56D69B' : '#E2E8F0');
      attr(clSub, 'fill', u > 0.8 ? '#38BDF8' : '#E2E8F0');
    }
    // Step Formula Rows
    if (t >= at('form') && t <= end('form') + 0.3) {
      fRows.forEach((r, idx) => op(r, P(t, mid('form', 0.28 + idx * 0.14), 0.3)));
      op(noMol, P(t, mid('form', 0.78), 0.3));
    }
    // Pulse MgO bar
    if (t >= at('mgo') && t <= end('mgo') + 0.3) {
      const p = P(t, mid('mgo', 0.35), 0.8);
      attr(mgoBar, 'width', 240 * lerp(0.38, 0.96, p));
    }
    // Animate Solid vs Molten Conductivity Switch
    if (t >= at('cond1') && t <= end('cond2') + 0.3) {
      const molten = t >= mid('cond2', 0.25);
      const meltP = ease(clamp((t - mid('cond2', 0.22)) / 1.1));
      bulbS.set(molten ? meltP : 0);
      wLoop.set(molten ? meltP : 0);
      if (molten) wLoop.upd(t, 85);
      setText(bulbLbl, molten && meltP > 0.5 ? 'ON!' : 'OFF');
      attr(bulbLbl, 'fill', molten && meltP > 0.5 ? '#56D69B' : '#FF6B6B');
      setText(stateChip.label, molten ? 'MOLTEN / AQUEOUS — FREE-MOVING IONS!' : 'STATE: SOLID — IONS FIXED IN LATTICE!');
      attr(stateChip.box, 'fill', molten ? '#14532D' : '#7F1D1D');
      attr(stateChip.box, 'stroke', molten ? '#56D69B' : '#FF6B6B');
      ions.forEach(ion => {
        if (!molten) {
          const jx = Math.sin(t * 22 + ion.ph) * 2.2, jy = Math.cos(t * 26 + ion.ph) * 2.2;
          tr(ion.g, ion.sx + jx, ion.sy + jy);
        } else {
          const drift = Math.sin(t * 1.8 + ion.ph) * 18;
          const tx = ion.isPos ? lerp(ion.sx, -78 + (ion.ph % 3) * 12, meltP) : lerp(ion.sx, 78 - (ion.ph % 3) * 12, meltP);
          const ty = ion.sy + Math.sin(t * 2.6 + ion.ph) * 16 * meltP;
          tr(ion.g, tx + drift * 0.45 * meltP, ty);
        }
      });
      if (t >= mid('cond2', 0.48)) ionStamp.set(P(t, mid('cond2', 0.48), 0.35, linear));
      else op(ionStamp, 0);
    }
    // Animate Brittleness layer shift
    if (t >= at('brit') && t <= end('brit') + 0.3) {
      const sh = ease(clamp((t - mid('brit', 0.15)) / 0.8));
      tr(topRow, 28 * sh, -4 * sh);
      op(repelLbl, clamp((sh - 0.5) * 2));
    }
  };
});
