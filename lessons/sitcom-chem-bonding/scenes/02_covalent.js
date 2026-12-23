/* Scene 2: Covalent bonding & simple molecules.
   Dot-and-cross galleries covering ALL 9 required IGCSE molecules (H2, Cl2, HCl; H2O, NH3, CH4; O2, CO2, N2) +
   SHOWPIECE 2: Simple-Molecular Boiling Animator with Bunsen burner, rising thermometer, dashed weak IMFs snapping
   apart while solid glowing covalent bonds INSIDE each molecule stay 100% INTACT + slamming stamp!
   Plus Bigger Mr (Hexane C6H14 vs Methane CH4) boiling trend & zero conductivity card. */
scene('covalent', S => {
  const { at, end, mid } = S;
  const d = sci11Director(S);

  d.add('room', sci11Room(d.bg));
  d.add('stage', sci11StageBg(d.bg));
  d.who('rohan'); d.who('dr_patel'); d.who('mole'); d.who('joule');

  // Helper to draw a crisp electron dot or cross
  const drawDot = (p, x, y, col) => E('circle', { cx: x, cy: y, r: 4.5, fill: col || '#FFE45C' }, p);
  const drawCross = (p, x, y, col) => E('path', { d: `M${x - 4.5},${y - 4.5} L${x + 4.5},${y + 4.5} M${x + 4.5},${y - 4.5} L${x - 4.5},${y + 4.5}`, stroke: col || '#FB7185', 'stroke-width': 2.6, 'stroke-linecap': 'round' }, p);

  // 1. Definition card ('def')
  const cDef = sci11Card(d.fg,
    '**COVALENT BOND:** a **shared pair of electrons** between two **non-metals**, attracted to both nuclei.\n• Hydrogen aims for **2** outer electrons; all others aim for **8** (octet)\n• Unbonded outer electron pairs = **lone pairs**',
    { w: 710, size: 24, tab: 'COVALENT BONDING', tabCol: '#0F766E', stroke: SCI11.accent, boldFill: '#FFE45C' });

  // 2. Single-Bond Dot-and-Cross Gallery: H2, Cl2, HCl ('single')
  const sngG = G(d.fg);
  E('rect', { x: -355, y: -232, width: 710, height: 464, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.violet, 'stroke-width': 4 }, sngG);
  T(sngG, 0, -188, 'SINGLE BONDS (1 SHARED PAIR = 2e⁻) — OUTER SHELLS ONLY', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // H2 box
  const h2Box = G(sngG);
  E('rect', { x: -334, y: -146, width: 210, height: 300, rx: 16, fill: 'rgba(255,255,255,0.05)', stroke: '#38BDF8', 'stroke-width': 2.5 }, h2Box);
  T(h2Box, -229, -110, 'H₂', { size: 28, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  E('circle', { cx: -255, cy: -10, r: 36, fill: 'none', stroke: '#FFE45C', 'stroke-width': 2.5 }, h2Box);
  E('circle', { cx: -203, cy: -10, r: 36, fill: 'none', stroke: '#56D69B', 'stroke-width': 2.5 }, h2Box);
  T(h2Box, -267, -3, 'H', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(h2Box, -191, -3, 'H', { size: 20, weight: 800, anchor: 'middle', fill: '#56D69B' });
  drawDot(h2Box, -229, -18, '#FFE45C'); drawCross(h2Box, -229, -2, '#56D69B');
  T(h2Box, -229, 76, '1 shared pair\n0 lone pairs', { size: 17.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });

  // Cl2 box
  const cl2Box = G(sngG);
  E('rect', { x: -106, y: -146, width: 212, height: 300, rx: 16, fill: 'rgba(255,255,255,0.05)', stroke: '#A78BFA', 'stroke-width': 2.5 }, cl2Box);
  T(cl2Box, 0, -110, 'Cl₂', { size: 28, weight: 800, anchor: 'middle', fill: '#A78BFA' });
  E('circle', { cx: -32, cy: -10, r: 44, fill: 'none', stroke: '#A78BFA', 'stroke-width': 2.5 }, cl2Box);
  E('circle', { cx: 32, cy: -10, r: 44, fill: 'none', stroke: '#FB7185', 'stroke-width': 2.5 }, cl2Box);
  T(cl2Box, -44, -3, 'Cl', { size: 19, weight: 800, anchor: 'middle', fill: '#A78BFA' });
  T(cl2Box, 44, -3, 'Cl', { size: 19, weight: 800, anchor: 'middle', fill: '#FB7185' });
  drawDot(cl2Box, 0, -18, '#A78BFA'); drawCross(cl2Box, 0, -2, '#FB7185');
  // 3 lone pairs left Cl (dots)
  [[-38, -53], [-26, -53], [-75, -17], [-75, -3], [-38, 33], [-26, 33]].forEach(([x, y]) => drawDot(cl2Box, x, y, '#A78BFA'));
  // 3 lone pairs right Cl (crosses)
  [[26, -53], [38, -53], [75, -17], [75, -3], [26, 33], [38, 33]].forEach(([x, y]) => drawCross(cl2Box, x, y, '#FB7185'));
  T(cl2Box, 0, 76, '1 shared pair\n3 lone pairs each Cl', { size: 17.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });

  // HCl box
  const hclBox = G(sngG);
  E('rect', { x: 124, y: -146, width: 210, height: 300, rx: 16, fill: 'rgba(255,255,255,0.05)', stroke: '#56D69B', 'stroke-width': 2.5 }, hclBox);
  T(hclBox, 229, -110, 'HCl', { size: 28, weight: 800, anchor: 'middle', fill: '#56D69B' });
  E('circle', { cx: 193, cy: -10, r: 30, fill: 'none', stroke: '#FFE45C', 'stroke-width': 2.5 }, hclBox);
  E('circle', { cx: 248, cy: -10, r: 44, fill: 'none', stroke: '#A78BFA', 'stroke-width': 2.5 }, hclBox);
  T(hclBox, 183, -3, 'H', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(hclBox, 256, -3, 'Cl', { size: 19, weight: 800, anchor: 'middle', fill: '#A78BFA' });
  drawDot(hclBox, 214, -18, '#FFE45C'); drawCross(hclBox, 214, -2, '#A78BFA');
  [[242, -53], [254, -53], [291, -17], [291, -3], [242, 33], [254, 33]].forEach(([x, y]) => drawCross(hclBox, x, y, '#A78BFA'));
  T(hclBox, 229, 76, 'H reaches 2\nCl = 8 (3 lone pairs)', { size: 17.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  T(sngG, 0, 198, 'Overlap = shared pair (dot from one atom + cross from the other)', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  // 3. H2O, NH3, CH4 Dot-and-Cross Trio ('h2o')
  const hydG = G(d.fg);
  E('rect', { x: -355, y: -232, width: 710, height: 464, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.emerald, 'stroke-width': 4 }, hydG);
  T(hydG, 0, -188, 'REQUIRED HYDRIDES — H₂O, NH₃ & CH₄', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // H2O
  const wBox = G(hydG);
  E('rect', { x: -334, y: -146, width: 210, height: 320, rx: 16, fill: 'rgba(255,255,255,0.05)', stroke: '#38BDF8', 'stroke-width': 2.5 }, wBox);
  T(wBox, -229, -110, 'H₂O  (Water)', { size: 22, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  E('circle', { cx: -229, cy: -8, r: 38, fill: 'none', stroke: '#56D69B', 'stroke-width': 2.5 }, wBox);
  E('circle', { cx: -275, cy: -8, r: 24, fill: 'none', stroke: '#FFE45C', 'stroke-width': 2.2 }, wBox);
  E('circle', { cx: -183, cy: -8, r: 24, fill: 'none', stroke: '#FFE45C', 'stroke-width': 2.2 }, wBox);
  T(wBox, -229, -1, 'O', { size: 20, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(wBox, -284, -2, 'H', { size: 16, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(wBox, -174, -2, 'H', { size: 16, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  drawDot(wBox, -258, -14, '#56D69B'); drawCross(wBox, -258, -2, '#FFE45C');
  drawDot(wBox, -200, -14, '#56D69B'); drawCross(wBox, -200, -2, '#FFE45C');
  [[-236, -44], [-222, -44], [-236, 28], [-222, 28]].forEach(([x, y]) => drawDot(wBox, x, y, '#56D69B'));
  T(wBox, -229, 86, '2 single bonds\n2 lone pairs on O\n(bent molecule)', { size: 16.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });

  // NH3
  const nhBox = G(hydG);
  E('rect', { x: -106, y: -146, width: 212, height: 320, rx: 16, fill: 'rgba(255,255,255,0.05)', stroke: '#A78BFA', 'stroke-width': 2.5 }, nhBox);
  T(nhBox, 0, -110, 'NH₃  (Ammonia)', { size: 21, weight: 800, anchor: 'middle', fill: '#A78BFA' });
  E('circle', { cx: 0, cy: -14, r: 38, fill: 'none', stroke: '#38BDF8', 'stroke-width': 2.5 }, nhBox);
  [[-46, -14], [46, -14], [0, 32]].forEach(([x, y]) => E('circle', { cx: x, cy: y, r: 23, fill: 'none', stroke: '#FFE45C', 'stroke-width': 2.2 }, nhBox));
  T(nhBox, 0, -7, 'N', { size: 20, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(nhBox, -55, -8, 'H', { size: 16, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(nhBox, 55, -8, 'H', { size: 16, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(nhBox, 0, 44, 'H', { size: 16, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  drawDot(nhBox, -30, -20, '#38BDF8'); drawCross(nhBox, -30, -8, '#FFE45C');
  drawDot(nhBox, 30, -20, '#38BDF8'); drawCross(nhBox, 30, -8, '#FFE45C');
  drawDot(nhBox, -7, 17, '#38BDF8'); drawCross(nhBox, 7, 17, '#FFE45C');
  drawDot(nhBox, -7, -50, '#38BDF8'); drawDot(nhBox, 7, -50, '#38BDF8');
  T(nhBox, 0, 96, '3 single bonds\n1 lone pair on N', { size: 17, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });

  // CH4
  const chBox = G(hydG);
  E('rect', { x: 124, y: -146, width: 210, height: 320, rx: 16, fill: 'rgba(255,255,255,0.05)', stroke: '#F5B731', 'stroke-width': 2.5 }, chBox);
  T(chBox, 229, -110, 'CH₄  (Methane)', { size: 21, weight: 800, anchor: 'middle', fill: '#F5B731' });
  E('circle', { cx: 229, cy: -8, r: 36, fill: 'none', stroke: '#F5B731', 'stroke-width': 2.5 }, chBox);
  [[229, -52], [229, 36], [185, -8], [273, -8]].forEach(([x, y]) => E('circle', { cx: x, cy: y, r: 21, fill: 'none', stroke: '#56D69B', 'stroke-width': 2.2 }, chBox));
  T(chBox, 229, -1, 'C', { size: 20, weight: 800, anchor: 'middle', fill: '#F5B731' });
  T(chBox, 229, -56, 'H', { size: 15, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(chBox, 229, 48, 'H', { size: 15, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(chBox, 175, -2, 'H', { size: 15, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(chBox, 283, -2, 'H', { size: 15, weight: 800, anchor: 'middle', fill: '#56D69B' });
  drawDot(chBox, 222, -37, '#F5B731'); drawCross(chBox, 236, -37, '#56D69B');
  drawDot(chBox, 222, 21, '#F5B731'); drawCross(chBox, 236, 21, '#56D69B');
  drawDot(chBox, 199, -14, '#F5B731'); drawCross(chBox, 199, -2, '#56D69B');
  drawDot(chBox, 259, -14, '#F5B731'); drawCross(chBox, 259, -2, '#56D69B');
  T(chBox, 229, 98, '4 single bonds\n0 lone pairs on C\n(tetrahedral)', { size: 16, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });

  // 4. Multiple-Bond Trio: O2, CO2, N2 ('multi')
  const mulG = G(d.fg);
  E('rect', { x: -355, y: -232, width: 710, height: 464, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.gold, 'stroke-width': 4 }, mulG);
  T(mulG, 0, -188, 'MULTIPLE BONDS — DOUBLE (O₂, CO₂) & TRIPLE (N₂)', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // O2
  const o2Box = G(mulG);
  E('rect', { x: -334, y: -146, width: 210, height: 320, rx: 16, fill: 'rgba(255,255,255,0.05)', stroke: '#FB7185', 'stroke-width': 2.5 }, o2Box);
  T(o2Box, -229, -110, 'O₂  (O=O)', { size: 24, weight: 800, anchor: 'middle', fill: '#FB7185' });
  E('circle', { cx: -260, cy: -8, r: 42, fill: 'none', stroke: '#FB7185', 'stroke-width': 2.5 }, o2Box);
  E('circle', { cx: -198, cy: -8, r: 42, fill: 'none', stroke: '#38BDF8', 'stroke-width': 2.5 }, o2Box);
  T(o2Box, -274, -1, 'O', { size: 19, weight: 800, anchor: 'middle', fill: '#FB7185' });
  T(o2Box, -184, -1, 'O', { size: 19, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  drawDot(o2Box, -234, -20, '#FB7185'); drawCross(o2Box, -224, -20, '#38BDF8');
  drawDot(o2Box, -234, 4, '#FB7185'); drawCross(o2Box, -224, 4, '#38BDF8');
  [[-270, -48], [-258, -48], [-270, 32], [-258, 32]].forEach(([x, y]) => drawDot(o2Box, x, y, '#FB7185'));
  [[-200, -48], [-188, -48], [-200, 32], [-188, 32]].forEach(([x, y]) => drawCross(o2Box, x, y, '#38BDF8'));
  T(o2Box, -229, 86, 'Double bond\n2 shared pairs (4e⁻)\n2 lone pairs each O', { size: 16.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });

  // CO2
  const co2Box = G(mulG);
  E('rect', { x: -106, y: -146, width: 212, height: 320, rx: 16, fill: 'rgba(255,255,255,0.05)', stroke: '#F5B731', 'stroke-width': 2.5 }, co2Box);
  T(co2Box, 0, -110, 'CO₂  (O=C=O)', { size: 23, weight: 800, anchor: 'middle', fill: '#F5B731' });
  E('circle', { cx: -52, cy: -8, r: 34, fill: 'none', stroke: '#FB7185', 'stroke-width': 2.4 }, co2Box);
  E('circle', { cx: 0, cy: -8, r: 34, fill: 'none', stroke: '#F5B731', 'stroke-width': 2.4 }, co2Box);
  E('circle', { cx: 52, cy: -8, r: 34, fill: 'none', stroke: '#FB7185', 'stroke-width': 2.4 }, co2Box);
  T(co2Box, -64, -2, 'O', { size: 17, weight: 800, anchor: 'middle', fill: '#FB7185' });
  T(co2Box, 0, -2, 'C', { size: 17, weight: 800, anchor: 'middle', fill: '#F5B731' });
  T(co2Box, 64, -2, 'O', { size: 17, weight: 800, anchor: 'middle', fill: '#FB7185' });
  [[-26, -18], [-26, 2], [26, -18], [26, 2]].forEach(([x, y]) => { drawDot(co2Box, x - 4, y, '#F5B731'); drawCross(co2Box, x + 5, y, '#FB7185'); });
  T(co2Box, 0, 86, '2 double bonds\nLinear molecule\n2 lone pairs each O', { size: 16.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });

  // N2
  const n2Box = G(mulG);
  E('rect', { x: 124, y: -146, width: 210, height: 320, rx: 16, fill: 'rgba(255,255,255,0.05)', stroke: '#56D69B', 'stroke-width': 2.5 }, n2Box);
  T(n2Box, 229, -110, 'N₂  (N≡N)', { size: 24, weight: 800, anchor: 'middle', fill: '#56D69B' });
  E('circle', { cx: 198, cy: -8, r: 42, fill: 'none', stroke: '#56D69B', 'stroke-width': 2.5 }, n2Box);
  E('circle', { cx: 260, cy: -8, r: 42, fill: 'none', stroke: '#A78BFA', 'stroke-width': 2.5 }, n2Box);
  T(n2Box, 182, -1, 'N', { size: 19, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(n2Box, 276, -1, 'N', { size: 19, weight: 800, anchor: 'middle', fill: '#A78BFA' });
  [-22, -8, 6].forEach(y => { drawDot(n2Box, 224, y, '#56D69B'); drawCross(n2Box, 234, y, '#A78BFA'); });
  drawDot(n2Box, 156, -15, '#56D69B'); drawDot(n2Box, 156, -1, '#56D69B');
  drawCross(n2Box, 302, -15, '#A78BFA'); drawCross(n2Box, 302, -1, '#A78BFA');
  T(n2Box, 229, 86, 'Triple bond (3 pairs)\n1 lone pair each N\nVery strong → unreactive!', { size: 16, weight: 700, anchor: 'middle', fill: '#56D69B', font: FB });

  // 5. SHOWPIECE 2: Simple-Molecular Boiling Animator ('boil1' + 'boil2')
  const boilG = G(d.fg);
  E('rect', { x: -355, y: -238, width: 710, height: 476, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.rose, 'stroke-width': 4 }, boilG);
  T(boilG, 0, -196, 'BOILING SIMPLE MOLECULES — WHAT ACTUALLY BREAKS?', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Legend row
  E('line', { x1: -310, y1: -158, x2: -255, y2: -158, stroke: '#38BDF8', 'stroke-width': 5 }, boilG);
  T(boilG, -245, -151, 'Strong C–H covalent bond', { size: 17.5, weight: 800, fill: '#38BDF8' });
  E('line', { x1: 30, y1: -158, x2: 85, y2: -158, stroke: '#F5B731', 'stroke-width': 4, 'stroke-dasharray': '7 6' }, boilG);
  T(boilG, 95, -151, 'Weak intermolecular force', { size: 17.5, weight: 800, fill: '#F5B731' });

  // Vessel frame
  E('rect', { x: -292, y: -136, width: 396, height: 214, rx: 16, fill: 'rgba(56,189,248,0.07)', stroke: GLASS.stroke, 'stroke-width': 3.5 }, boilG);
  // Thermometer right of vessel
  const therm = thermometer(boilG, 172, '#FF6B6B'); tr(therm, 148, 72);
  const tempLbl = T(boilG, 182, -40, '−180 °C', { size: 21, weight: 800, fill: '#FFE45C' });
  const stateLbl = T(boilG, 182, -8, 'Liquid', { size: 18, weight: 700, fill: '#38BDF8', font: FB });
  // Bunsen burner below vessel
  const flame = bunsen(boilG, 0.50); tr(flame, -94, 148);
  flame.set('blue');

  // 4 discrete CH4 molecules with SOLID cyan covalent C-H bonds
  const makeCH4 = (p) => {
    const g = G(p);
    const hs = [[0, -26], [0, 26], [-26, 0], [26, 0]];
    hs.forEach(([hx, hy]) => E('line', { x1: 0, y1: 0, x2: hx, y2: hy, stroke: '#38BDF8', 'stroke-width': 5, 'stroke-linecap': 'round' }, g));
    E('circle', { r: 13, fill: '#334155', stroke: '#38BDF8', 'stroke-width': 2.5 }, g);
    T(g, 0, 5, 'C', { size: 13.5, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    hs.forEach(([hx, hy]) => {
      E('circle', { cx: hx, cy: hy, r: 8.5, fill: '#F8FAFC', stroke: '#38BDF8', 'stroke-width': 2 }, g);
      T(g, hx, hy + 3.5, 'H', { size: 9.5, weight: 800, anchor: 'middle', fill: '#0F172A' });
    });
    return g;
  };
  const molBase = [[-188, 10], [-74, 18], [-146, -64], [-26, -54]];
  const molGas = [[-232, -82], [44, 34], [-182, 30], [36, -84]];
  const imfPairs = [[0, 1], [0, 2], [1, 3], [2, 3]];
  const imfLines = imfPairs.map(() => E('line', { stroke: '#F5B731', 'stroke-width': 4, 'stroke-dasharray': '8 6' }, boilG));
  const mols = molBase.map(() => makeCH4(boilG));

  const boilStamp = sci11Stamp(boilG, 'IMFs BREAK · COVALENT BONDS INTACT!', '#EF4444');
  tr(boilStamp, 0, 198, 0.41);

  // 6. Boiling-Point Trend: CH4 vs C6H14 ('trend')
  const trdG = G(d.fg);
  E('rect', { x: -355, y: -222, width: 710, height: 444, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.gold, 'stroke-width': 4 }, trdG);
  T(trdG, 0, -176, 'BIGGER Mr  =  STRONGER IMFs  =  HIGHER BOILING POINT!', { size: 19.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Left: Methane CH4
  E('rect', { x: -332, y: -136, width: 316, height: 274, rx: 16, fill: 'rgba(56,189,248,0.12)', stroke: '#38BDF8', 'stroke-width': 2.5 }, trdG);
  T(trdG, -174, -100, 'Methane  CH₄  (Mr = 16)', { size: 20, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  E('circle', { cx: -214, cy: -18, r: 22, fill: '#38BDF8', opacity: 0.85 }, trdG);
  E('circle', { cx: -134, cy: -18, r: 22, fill: '#38BDF8', opacity: 0.85 }, trdG);
  E('line', { x1: -190, y1: -18, x2: -158, y2: -18, stroke: '#F5B731', 'stroke-width': 3, 'stroke-dasharray': '5 5' }, trdG);
  T(trdG, -174, 48, 'Small molecules →\nvery weak IMFs\nBP = −161 °C (gas)', { size: 18, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });

  // Right: Hexane C6H14
  E('rect', { x: 16, y: -136, width: 316, height: 274, rx: 16, fill: 'rgba(245,183,49,0.14)', stroke: '#F5B731', 'stroke-width': 2.5 }, trdG);
  T(trdG, 174, -100, 'Hexane  C₆H₁₄  (Mr = 86)', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  for (let row = 0; row < 2; row++) {
    const ry = -38 + row * 48;
    for (let k = 0; k < 6; k++) {
      const rx = 64 + k * 44;
      if (k < 5) E('line', { x1: rx, y1: ry, x2: rx + 44, y2: ry, stroke: '#FFE45C', 'stroke-width': 4 }, trdG);
      E('circle', { cx: rx, cy: ry, r: 11, fill: '#F5B731', stroke: '#0F172A', 'stroke-width': 1.5 }, trdG);
      if (row === 0) E('line', { x1: rx, y1: ry + 13, x2: rx, y2: ry + 35, stroke: '#FB7185', 'stroke-width': 3, 'stroke-dasharray': '4 4' }, trdG);
    }
  }
  T(trdG, 174, 58, 'Larger molecules →\nstronger IMFs between them\n→ MORE energy → higher BP!', { size: 17.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  T(trdG, 0, 184, 'Both are SIMPLE MOLECULAR — only intermolecular forces are overcome!', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  // 7. No Conductivity card ('nocond')
  const cNoCond = sci11Card(d.fg,
    '**SIMPLE MOLECULES DO NOT USUALLY CONDUCT ELECTRICITY**\n• All electrons are **localised** (fixed) inside covalent bonds\n• **No free ions** and **no delocalised electrons**\n• Exception: **HCl** forms ions **in water**, so HCl(aq) conducts',
    { w: 705, size: 24, icon: 'cross', tab: 'INSULATOR IN ALL STATES', tabCol: '#B91C1C', stroke: SCI11.bad, boldFill: '#FFE45C' });

  d.shot(0, { set: 'room', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('single') - 0.05, { set: 'stage', cast: { mole: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('h2o') - 0.05, { set: 'stage', cast: { mole: { x: 205, y: 475, s: 0.96, mood: 'smug' } } })
    .shot(at('multi') - 0.05, { set: 'stage', cast: { joule: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('boil1') - 0.05, { set: 'stage', cast: { rohan: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('boil2') - 0.05, { conf: 'mole', cast: { mole: { x: 245, y: 440, s: 1.0, mood: 'annoyed' } } })
    .shot(at('trend') - 0.05, { set: 'stage', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('nocond') - 0.05, { conf: 'joule', cast: { joule: { x: 245, y: 440, s: 1.0, mood: 'deadpan' } } });

  d.shake(at('boil2') + 0.5, 8);
  d.pop(cDef, at('def') + 0.06, end('def') + 0.2, 780, 365);
  d.pop(sngG, at('single') + 0.05, end('single') + 0.2, 780, 385);
  d.pop(hydG, at('h2o') + 0.05, end('h2o') + 0.2, 780, 385);
  d.pop(mulG, at('multi') + 0.05, end('multi') + 0.2, 780, 385);
  d.pop(boilG, at('boil1') + 0.05, end('boil2') + 0.2, 780, 388);
  d.pop(trdG, at('trend') + 0.06, end('trend') + 0.2, 780, 385);
  d.pop(cNoCond, at('nocond') + 0.06, end('nocond') + 0.3, 785, 370);

  return t => {
    d.upd(t);
    // Highlight sequential dot-and-cross boxes
    if (t >= at('single') && t <= end('single') + 0.3) {
      op(h2Box, P(t, at('single') + 0.1, 0.3));
      op(cl2Box, P(t, mid('single', 0.34), 0.3));
      op(hclBox, P(t, mid('single', 0.62), 0.3));
    }
    if (t >= at('h2o') && t <= end('h2o') + 0.3) {
      op(wBox, P(t, at('h2o') + 0.1, 0.3));
      op(nhBox, P(t, mid('h2o', 0.36), 0.3));
      op(chBox, P(t, mid('h2o', 0.68), 0.3));
    }
    if (t >= at('multi') && t <= end('multi') + 0.3) {
      op(o2Box, P(t, at('multi') + 0.1, 0.3));
      op(co2Box, P(t, mid('multi', 0.35), 0.3));
      op(n2Box, P(t, mid('multi', 0.65), 0.3));
    }
    // Animate Simple-Molecular Boiling Animator
    if (t >= at('boil1') && t <= end('boil2') + 0.3) {
      flame.upd(t);
      const bp = ease(clamp((t - mid('boil1', 0.35)) / 3.2));
      therm.set(lerp(0.22, 0.85, bp));
      setText(tempLbl, bp > 0.5 ? '−161 °C' : '−180 °C');
      setText(stateLbl, bp > 0.5 ? 'Boiling → Gas!' : 'Liquid');
      attr(stateLbl, 'fill', bp > 0.5 ? '#FFE45C' : '#38BDF8');
      const curPos = molBase.map((p, i) => {
        const x = lerp(p[0], molGas[i][0], bp) + Math.sin(t * (2.5 + i) + i) * (4 + 10 * bp);
        const y = lerp(p[1], molGas[i][1], bp) + Math.cos(t * (2.1 + i) + i) * (4 + 8 * bp);
        tr(mols[i], x, y, 1, Math.sin(t * 2 + i) * (10 + 18 * bp));
        return [x, y];
      });
      imfPairs.forEach(([a, b], idx) => {
        const l = imfLines[idx];
        attr(l, 'x1', curPos[a][0]); attr(l, 'y1', curPos[a][1]);
        attr(l, 'x2', curPos[b][0]); attr(l, 'y2', curPos[b][1]);
        op(l, clamp(1 - bp * 1.45));
      });
      if (t >= mid('boil2', 0.42)) boilStamp.set(P(t, mid('boil2', 0.42), 0.35, linear));
      else op(boilStamp, 0);
    }
  };
});
