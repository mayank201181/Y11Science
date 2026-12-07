/* Scene 4: Metallic bonding, malleability & alloys.
   Sea of delocalised electrons current animation + High MP card +
   SHOWPIECE 4A: Pure Metal Sliding Layers (Malleable & Ductile — bends without shattering) +
   SHOWPIECE 4B: Pure Metal vs Alloy Distorted-Layer Jam (Brass = Cu + Zn; different-sized atoms jam layers!) +
   Examiner trap card (DISTORTED LAYERS, never "stronger bonds"). */
scene('metallic', S => {
  const { at, end, mid } = S;
  const d = sci11Director(S);

  d.add('room', sci11Room(d.bg));
  d.add('stage', sci11StageBg(d.bg));
  d.who('rohan'); d.who('dr_patel'); d.who('mole'); d.who('joule');

  // 1. Definition card ('def')
  const cDef = sci11Card(d.fg,
    '**METALLIC BONDING:** regular lattice of **positive metal ions** surrounded by a **sea of delocalised electrons**.\n• Metal atoms release outer electrons into a shared mobile sea\n• Held by **strong electrostatic attraction** between ions and e⁻ sea',
    { w: 710, size: 24, tab: 'METALLIC LATTICE', tabCol: '#0F766E', stroke: SCI11.accent, boldFill: '#FFE45C' });

  // 2. Electrical & Thermal Conductivity Electron-Sea Animation ('cond')
  const condG = G(d.fg);
  E('rect', { x: -355, y: -228, width: 710, height: 456, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.gold, 'stroke-width': 4 }, condG);
  T(condG, 0, -184, 'SEA OF DELOCALISED ELECTRONS — CONDUCTS SOLID & MOLTEN!', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Metal bar backdrop
  E('rect', { x: -292, y: -132, width: 584, height: 236, rx: 18, fill: 'rgba(245,183,49,0.12)', stroke: '#F59E0B', 'stroke-width': 3 }, condG);
  T(condG, -318, -10, '−', { size: 36, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(condG, 318, -10, '+', { size: 36, weight: 800, anchor: 'middle', fill: '#FB7185' });
  // 3x5 positive metal ions
  for (let r = 0; r < 3; r++) {
    for (let c = 0; c < 5; c++) {
      const ix = -208 + c * 104, iy = -84 + r * 70;
      E('circle', { cx: ix, cy: iy, r: 24, fill: ball('#F59E0B', '#B45309'), stroke: '#FFF7E8', 'stroke-width': 2 }, condG);
      T(condG, ix, iy + 8, 'M⁺', { size: 18, weight: 800, anchor: 'middle', fill: '#0F172A' });
    }
  }
  // 14 drifting yellow delocalised electrons
  const seaDots = [];
  for (let i = 0; i < 14; i++) {
    const eg = G(condG);
    E('circle', { r: 12, fill: glow('#38BDF8') }, eg);
    E('circle', { r: 6.5, fill: '#38BDF8', stroke: '#0F172A', 'stroke-width': 1.5 }, eg);
    T(eg, 0, 3.5, 'e⁻', { size: 9, weight: 800, anchor: 'middle', fill: '#0F172A' });
    seaDots.push({ eg, base: i / 14, y: -112 + (i % 4) * 62 + ((i % 2) * 14), ph: i * 1.1 });
  }
  T(condG, 0, 146, '• Applied voltage → delocalised e⁻ drift freely & carry charge (electrical)', { size: 16, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  T(condG, 0, 182, '• Mobile e⁻ also transfer kinetic energy fast (thermal) — solid AND molten!', { size: 16, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  // 3. High Melting Points card ('mp')
  const cMp = sci11Card(d.fg,
    '**HIGH MELTING POINTS (MOST METALS)**\n• Strong electrostatic attraction between **positive metal ions** and **delocalised electron sea** extends throughout the giant lattice.\n• Takes a **large amount of energy** to overcome (e.g. Copper MP = **1083 °C**)!',
    { w: 705, size: 24, tab: 'STRONG METALLIC BOND', tabCol: '#6D28D9', stroke: SCI11.violet, boldFill: '#FFE45C' });

  // 4. SHOWPIECE 4A: Pure Metal Sliding Layers ('mall')
  const mallG = G(d.fg);
  E('rect', { x: -355, y: -232, width: 710, height: 464, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.sky, 'stroke-width': 4 }, mallG);
  T(mallG, 0, -186, 'PURE METAL — IDENTICAL LAYERS SLIDE (MALLEABLE & DUCTILE)', { size: 19, weight: 800, anchor: 'middle', fill: '#38BDF8' });

  // Electron sea aura behind layers
  E('rect', { x: -292, y: -120, width: 584, height: 222, rx: 18, fill: 'rgba(56,189,248,0.14)', stroke: '#38BDF8', 'stroke-width': 2.5, 'stroke-dasharray': '8 6' }, mallG);
  const pureTop = G(mallG);
  const pureMid = G(mallG);
  const pureBot = G(mallG);
  [[-66, pureTop], [-8, pureMid], [50, pureBot]].forEach(([y, grp]) => {
    for (let c = 0; c < 6; c++) {
      const x = -175 + c * 62;
      E('circle', { cx: x, cy: y, r: 24, fill: ball('#F59E0B', '#B45309'), stroke: '#FFFFFF', 'stroke-width': 2 }, grp);
      T(grp, x, y + 7, '+', { size: 24, weight: 800, anchor: 'middle', fill: '#0F172A' });
    }
  });
  // Force arrow pushing top layer
  const forceArr = arrow(mallG, -310, -66, -218, -66, { color: '#FFE45C', width: 7 });
  T(mallG, -264, -84, 'FORCE', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const slidePill = chip(mallG, 'Layers slide smoothly · Electron sea reforms → BENDS, NEVER SHATTERS!', { size: 15.5, fill: '#14532D', stroke: '#56D69B', sw: 2.5, color: '#FFFFFF' });
  tr(slidePill, 0, 152);
  T(mallG, 0, 202, 'Malleable = hammered into sheets  ·  Ductile = drawn into wires', { size: 18, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });

  // 5. SHOWPIECE 4B: Pure Metal vs Alloy Distorted-Layer Jam ('alloy1')
  const allG = G(d.fg);
  E('rect', { x: -355, y: -234, width: 710, height: 468, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.rose, 'stroke-width': 4 }, allG);
  T(allG, 0, -194, 'PURE METAL vs ALLOY — WHY BRASS & STEEL ARE HARDER!', { size: 19.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left box: Pure Metal (slides easily)
  E('rect', { x: -334, y: -158, width: 322, height: 296, rx: 16, fill: 'rgba(86,214,155,0.10)', stroke: '#56D69B', 'stroke-width': 2.5 }, allG);
  T(allG, -173, -124, 'PURE COPPER (REGULAR)', { size: 18.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const aPureTop = G(allG);
  for (let c = 0; c < 4; c++) {
    E('circle', { cx: -260 + c * 52, cy: -54, r: 21, fill: '#F59E0B', stroke: '#FFFFFF', 'stroke-width': 2 }, aPureTop);
    E('circle', { cx: -260 + c * 52, cy: -2, r: 21, fill: '#F59E0B', stroke: '#FFFFFF', 'stroke-width': 2 }, allG);
    E('circle', { cx: -260 + c * 52, cy: 50, r: 21, fill: '#F59E0B', stroke: '#FFFFFF', 'stroke-width': 2 }, allG);
  }
  T(allG, -173, 102, 'Identical atoms → layers slide\neasily → softer & malleable', { size: 16, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });

  // Right box: Alloy (distorted layers JAM!)
  E('rect', { x: 12, y: -158, width: 322, height: 296, rx: 16, fill: 'rgba(239,68,68,0.12)', stroke: '#FB7185', 'stroke-width': 2.5 }, allG);
  T(allG, 173, -124, 'ALLOY — BRASS (Cu + Zn)', { size: 18.5, weight: 800, anchor: 'middle', fill: '#FB7185' });
  const alloyLayer = G(allG);
  // Distorted lattice with larger foreign purple atoms buckling rows
  const allAtoms = [
    [76, -54, 20, '#F59E0B'], [128, -58, 20, '#F59E0B'], [190, -40, 30, '#A78BFA'], [254, -56, 20, '#F59E0B'],
    [76, 0, 20, '#F59E0B'], [134, 12, 29, '#A78BFA'], [200, 14, 20, '#F59E0B'], [254, -2, 20, '#F59E0B'],
    [76, 52, 20, '#F59E0B'], [134, 60, 20, '#F59E0B'], [192, 56, 20, '#F59E0B'], [250, 50, 20, '#F59E0B'],
  ];
  allAtoms.forEach(([cx, cy, r, fill]) => {
    E('circle', { cx, cy, r, fill, stroke: '#FFFFFF', 'stroke-width': 2 }, alloyLayer);
    if (r > 25) T(alloyLayer, cx, cy + 5, 'Zn', { size: 15, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  });
  T(allG, 173, 102, 'Different-sized atoms DISTORT\nlayers → JAMMED → HARDER!', { size: 16, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  const jamStamp = sci11Stamp(allG, 'LAYERS JAMMED → HARDER!', '#EF4444');
  tr(jamStamp, 0, 190, 0.45);

  // 6. Examiner Trap Compare Card ('alloy2')
  const trapCmp = sci11Compare(d.fg,
    { title: '✗  EXAM TRAP (0 MARKS)', col: SCI11.bad, body: '"Alloys are harder than pure metals because they have **stronger bonds**."' },
    { title: '✓  MARK-SCHEME ANSWER', col: SCI11.good, body: 'Different-sized atoms **distort the regular metallic layers**, making it **harder for layers to slide**!' },
    { w: 720 });

  d.shot(0, { set: 'room', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('cond') - 0.05, { set: 'stage', cast: { joule: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('mp') - 0.05, { set: 'room', cast: { mole: { x: 205, y: 475, s: 0.96, mood: 'smug' } } })
    .shot(at('mall') - 0.05, { set: 'stage', cast: { rohan: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('alloy1') - 0.05, { set: 'stage', cast: { mole: { x: 205, y: 475, s: 0.96, mood: 'smug' } } })
    .shot(at('alloy2') - 0.05, { conf: 'dr_patel', cast: { dr_patel: { x: 245, y: 455, s: 1.0, mood: 'deadpan' } } });

  d.shake(at('alloy1') + 0.65, 7);
  d.pop(cDef, at('def') + 0.06, end('def') + 0.2, 780, 365);
  d.pop(condG, at('cond') + 0.05, end('cond') + 0.2, 780, 385);
  d.pop(cMp, at('mp') + 0.06, end('mp') + 0.2, 780, 365);
  d.pop(mallG, at('mall') + 0.05, end('mall') + 0.2, 780, 385);
  d.pop(allG, at('alloy1') + 0.05, end('alloy1') + 0.2, 780, 386);
  d.pop(trapCmp, at('alloy2') + 0.06, end('alloy2') + 0.3, 785, 375);

  return t => {
    d.upd(t);
    // Animate drifting delocalised electrons
    if (t >= at('cond') && t <= end('cond') + 0.3) {
      seaDots.forEach(({ eg, base, y, ph }) => {
        const u = ((t * 0.35 + base) % 1);
        const x = lerp(-272, 272, u);
        tr(eg, x, y + Math.sin(t * 4 + ph) * 8);
      });
    }
    // Animate pure metal sliding layers
    if (t >= at('mall') && t <= end('mall') + 0.3) {
      const sh = ease(clamp((t - mid('mall', 0.22)) / 1.4));
      tr(pureTop, 56 * sh, 0);
      tr(pureMid, 24 * sh, 0);
      forceArr.set(P(t, at('mall') + 0.15, 0.5));
    }
    // Animate alloy jam vs pure slide
    if (t >= at('alloy1') && t <= end('alloy1') + 0.3) {
      const sl = 26 * wave(t, 2.2);
      tr(aPureTop, sl, 0);
      const jam = Math.sin(t * 36) * 2.5 * clamp(1 - (t - mid('alloy1', 0.35)) / 1.2);
      tr(alloyLayer, t > mid('alloy1', 0.3) ? jam : 0, 0);
      if (t >= mid('alloy1', 0.45)) jamStamp.set(P(t, mid('alloy1', 0.45), 0.35, linear));
      else op(jamStamp, 0);
    }
  };
});
