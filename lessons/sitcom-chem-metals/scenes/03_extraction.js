/* Scene 3: Extraction — Blast Furnace Iron & Cryolite Aluminium.
   SHOWPIECE 3A: Animated Blast Furnace Cross-Section with 3 Temperature Zones, rising CO bubbles,
   raw material hopper (Fe2O3, Coke C, Limestone CaCO3), molten Slag (CaSiO3) tap floating above molten Iron tap!
   SHOWPIECE 3B: Animated Aluminium Cryolite Electrolysis Cell showing MP dropping ~2072 C -> ~970 C,
   Al3+ + 3e- -> Al cathode pool, 2O2- -> O2 + 4e-, and shrinking carbon anodes (C + O2 -> CO2)! */
scene('extraction', S => {
  const { at, end, mid } = S;
  const d = sci11Director(S);

  d.add('room', sci11Room(d.bg));
  d.add('stage', sci11StageBg(d.bg));
  d.who('rohan'); d.who('dr_patel'); d.who('mole'); d.who('joule'); d.who('cell');

  // 1. Ore & Carbon Extraction Cutoff Card ('boundary')
  const cBound = G(d.fg);
  E('rect', { x: -355, y: -222, width: 710, height: 444, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.gold, 'stroke-width': 4 }, cBound);
  T(cBound, 0, -178, 'CHOOSING THE EXTRACTION METHOD — CARBON BOUNDARY', { size: 19.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(cBound, 0, -142, 'Ore = rock containing enough metal compound to extract economically', { size: 16.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  const bRows = [
    [-78, 'ABOVE CARBON', 'K · Na · Ca · Mg · Al  →  **ELECTROLYSIS**', '#FB7185'],
    [16, 'BELOW CARBON', 'Zn · Fe  →  **REDUCTION with C / CO**', '#56D69B'],
    [110, 'UNREACTIVE', 'Cu · Ag · Au  →  often found **NATIVE**!', '#38BDF8'],
  ];
  bRows.forEach(([y, tag, desc, col]) => {
    E('rect', { x: -322, y: y - 34, width: 644, height: 68, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.6 }, cBound);
    T(cBound, -298, y + 7, tag, { size: 17.5, weight: 800, fill: col });
    T(cBound, -118, y + 7, desc, { size: 17.5, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  });
  T(cBound, 0, 186, 'More reactive metal = more stable oxide = harder & costlier to extract!', { size: 17, weight: 800, anchor: 'middle', fill: '#FDBA74' });

  // 2. SHOWPIECE 3A: Animated Blast Furnace Cross-Section ('bf_raw' .. 'bf_slag')
  const bfG = G(d.fg);
  E('rect', { x: -358, y: -242, width: 716, height: 484, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: '#F97316', 'stroke-width': 4 }, bfG);
  const bfHead = T(bfG, 0, -204, 'BLAST FURNACE — EXTRACTING IRON FROM HAEMATITE (Fe₂O₃)', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Furnace tower body (left side: cx = -168)
  // Top hopper
  E('path', { d: 'M-220,-168 L-116,-168 L-138,-126 L-198,-126 Z', fill: '#475569', stroke: '#CBD5E1', 'stroke-width': 2.5 }, bfG);
  // Falling raw material pellets
  const pellets = [-182, -168, -154].map((px, i) => ({
    el: E('circle', { cx: px, cy: -154, r: 5.5, fill: i === 0 ? '#DC2626' : (i === 1 ? '#1E293B' : '#E2E8F0'), stroke: '#FFFFFF', 'stroke-width': 1 }, bfG),
    px, ph: i * 0.33,
  }));
  // Furnace shell with 3 glowing temperature zones
  E('path', { d: 'M-206,-126 L-248,14 L-232,124 L-104,124 L-88,14 L-130,-126 Z', fill: '#1E293B', stroke: '#94A3B8', 'stroke-width': 4 }, bfG);
  // Zone 3 (Upper ~600-900 C)
  const z3 = E('path', { d: 'M-202,-120 L-226,-40 L-110,-40 L-134,-120 Z', fill: '#991B1B', opacity: 0.72 }, bfG);
  // Zone 2 (Middle ~1000-1400 C)
  const z2 = E('path', { d: 'M-226,-40 L-244,20 L-92,20 L-110,-40 Z', fill: '#EA580C', opacity: 0.78 }, bfG);
  // Zone 1 (Bottom hot air blast ~1800 C)
  const z1 = E('path', { d: 'M-244,20 L-236,74 L-100,74 L-92,20 Z', fill: '#F59E0B', opacity: 0.85 }, bfG);
  // Molten SLAG layer floating on top of denser MOLTEN IRON
  const slagLayer = E('rect', { x: -232, y: 74, width: 128, height: 22, fill: '#94A3B8', stroke: '#E2E8F0', 'stroke-width': 1.5 }, bfG);
  const ironLayer = E('rect', { x: -230, y: 96, width: 124, height: 26, fill: '#EF4444', stroke: '#FCA5A5', 'stroke-width': 1.5 }, bfG);
  T(bfG, -168, 90, 'Molten Slag', { size: 12, weight: 800, anchor: 'middle', fill: '#0F172A' });
  T(bfG, -168, 114, 'Molten Iron', { size: 12.5, weight: 800, anchor: 'middle', fill: '#FFFFFF' });

  // Side hot-air blast tuyeres + slag/iron tap spouts
  arrow(bfG, -310, 48, -242, 48, { color: '#FFE45C', sw: 5, head: 14 });
  T(bfG, -296, 30, 'Hot air', { size: 13.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: -104, y: 80, width: 42, height: 10, rx: 3, fill: '#CBD5E1' }, bfG);
  T(bfG, -36, 89, 'Slag tap', { size: 12.5, weight: 800, fill: '#CBD5E1' });
  E('rect', { x: -104, y: 104, width: 42, height: 10, rx: 3, fill: '#F97316' }, bfG);
  T(bfG, -36, 114, 'Iron tap', { size: 12.5, weight: 800, fill: '#FDBA74' });

  // Rising CO gas bubbles inside furnace
  const coBub = bubbles(bfG, -206, -108, 76, 168, { n: 9, r: 6, speed: 0.48, color: '#FEF08A', fill: 'rgba(254,240,138,0.28)', seed: 51 });

  // Zone labels inside furnace
  T(bfG, -168, -74, 'ZONE 3\nFe₂O₃ → Fe', { size: 13, weight: 800, anchor: 'middle', fill: '#FEF3C7' });
  T(bfG, -168, -6, 'ZONE 2\nCO₂ → 2CO', { size: 13, weight: 800, anchor: 'middle', fill: '#FEF3C7' });
  T(bfG, -168, 52, 'ZONE 1: C + O₂', { size: 13, weight: 800, anchor: 'middle', fill: '#0F172A' });

  // Right-side dynamic stage equation cards (x: 10..344)
  const bfCards = [
    [-124, 'RAW MATERIALS (TOP + BASE)', 'Haematite (Fe₂O₃) · Coke · Limestone (CaCO₃)\n+ Hot air (O₂) blasted at bottom', '#38BDF8'],
    [-34, 'COKE: HEAT + REDUCING AGENT', '1) **C + O₂ → CO₂**  (exothermic heat)\n2) **CO₂ + C → 2CO**  (carbon monoxide)', '#F5B731'],
    [56, 'REDUCTION OF IRON ORE', '**Fe₂O₃ + 3CO → 2Fe + 3CO₂**\nDense molten pig iron sinks to bottom', '#FB7185'],
    [148, 'LIMESTONE → SLAG (NOT REDUCTION!)', '**CaCO₃ → CaO + CO₂** (thermal decomp.)\n**CaO + SiO₂ → CaSiO₃** (floats as slag)', '#56D69B'],
  ];
  const bfCardEls = bfCards.map(([y, hd, bd, col]) => {
    const cg = G(bfG);
    E('rect', { x: 10, y: y - 38, width: 334, height: 80, rx: 12, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.5 }, cg);
    T(cg, 24, y - 12, hd, { size: 13.5, weight: 800, fill: col });
    bd.split('\n').forEach((ln, k) => T(cg, 24, y + 12 + k * 21, ln, { size: 13, weight: 700, fill: '#F8FAFC', boldFill: '#FFE45C', font: FB }));
    return cg;
  });

  // 3. SHOWPIECE 3B: Cryolite Aluminium Electrolysis Cell ('al_cryo' + 'al_elec')
  const alG = G(d.fg);
  E('rect', { x: -358, y: -242, width: 716, height: 484, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.violet, 'stroke-width': 4 }, alG);
  const alHead = T(alG, 0, -202, 'ALUMINIUM EXTRACTION — BAUXITE (Al₂O₃) IN MOLTEN CRYOLITE', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Steel tank + graphite cathode lining (left x: -322..96)
  E('rect', { x: -318, y: -96, width: 414, height: 222, rx: 14, fill: '#334155', stroke: '#94A3B8', 'stroke-width': 3.5 }, alG);
  E('path', { d: 'M-300,-86 L-300,108 L78,108 L78,-86 L58,-86 L58,88 L-280,88 L-280,-86 Z', fill: '#1E293B', stroke: '#56D69B', 'stroke-width': 3 }, alG);
  E('rect', { x: -278, y: -62, width: 334, height: 118, fill: '#EA580C', opacity: 0.45 }, alG);
  T(alG, -111, 10, 'Molten Al₂O₃ + Cryolite (Na₃AlF₆)', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FEF3C7' });
  const alPool = E('rect', { x: -278, y: 54, width: 334, height: 32, fill: '#CBD5E1', stroke: '#F8FAFC', 'stroke-width': 2 }, alG);
  T(alG, -111, 76, 'Molten Al (sinks to base)', { size: 14.5, weight: 800, anchor: 'middle', fill: '#0F172A' });
  T(alG, -111, 120, 'Graphite lining = CATHODE (−)', { size: 15, weight: 800, anchor: 'middle', fill: '#56D69B' });

  // Hanging carbon anodes (+) that shrink during 'al_elec'
  E('rect', { x: -246, y: -158, width: 270, height: 14, rx: 5, fill: '#94A3B8' }, alG);
  T(alG, -111, -166, 'Graphite blocks = ANODES (+)', { size: 15, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  const anodes = [-208, -126, -44].map(bx => {
    E('line', { x1: bx + 18, y1: -144, x2: bx + 18, y2: -112, stroke: '#CBD5E1', 'stroke-width': 5 }, alG);
    return E('rect', { x: bx, y: -114, width: 36, height: 84, rx: 4, fill: '#475569', stroke: '#38BDF8', 'stroke-width': 2.5 }, alG);
  });
  const o2Bub = bubbles(alG, -220, -130, 220, 94, { n: 10, r: 6, speed: 0.44, color: '#FF6B5C', fill: 'rgba(255,107,92,0.45)', seed: 63 });
  const co2Puffs = [-190, -108, -26].map((px, i) => {
    const cg = G(alG);
    E('circle', { r: 15, fill: 'rgba(148,163,184,0.45)', stroke: '#CBD5E1', 'stroke-width': 2 }, cg);
    T(cg, 0, 5, 'CO₂', { size: 11, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    return { cg, px, ph: i * 0.33 };
  });

  // Right-side thermometer (~2072 C -> ~970 C)
  const alTherm = thermometer(alG, 168, '#EF4444'); tr(alTherm, 144, 74);
  const tPure = T(alG, 250, -74, 'Pure Al₂O₃:\n~2072 °C', { size: 16, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  const tCryo = T(alG, 250, 12, '+ Cryolite:\n~970 °C ✓', { size: 17.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const cryoChip = chip(alG, 'SAVES ENERGY!', { size: 14, h: 34, fill: '#14532D', stroke: '#56D69B', sw: 2, color: '#FFFFFF' });
  tr(cryoChip, 248, 92);

  // Bottom half-equations + anode burn strip
  const alEqBar = G(alG);
  E('rect', { x: -336, y: 146, width: 326, height: 74, rx: 12, fill: 'rgba(86,214,155,0.14)', stroke: '#56D69B', 'stroke-width': 2.5 }, alEqBar);
  T(alEqBar, -173, 174, 'CATHODE (−):  Al³⁺ + 3e⁻ → Al', { size: 17, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(alEqBar, -173, 202, 'Reduction · Liquid Al tapped off', { size: 15, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });

  E('rect', { x: 10, y: 146, width: 326, height: 74, rx: 12, fill: 'rgba(239,68,68,0.18)', stroke: '#EF4444', 'stroke-width': 2.5 }, alEqBar);
  T(alEqBar, 173, 174, 'ANODE (+):  2O²⁻ → O₂ + 4e⁻', { size: 17, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(alEqBar, 173, 202, 'C + O₂ → CO₂ · Replace anodes!', { size: 15, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });

  // 4. Cost Comparison Card ('al_cost')
  const costCmp = sci11Compare(d.fg,
    { title: 'ALUMINIUM (ELECTROLYSIS)', col: SCI11.bad, body: '• Above C → MUST use electrolysis\n• Vast **electrical energy** cost\n• High heat (~970 °C) to keep molten\n• Carbon anodes **burn away**' },
    { title: 'IRON (BLAST FURNACE)', col: SCI11.good, body: '• Below C → carbon reduction\n• Uses cheap **coke** and **hot air**\n• **CO** reduces Fe₂O₃ continuously\n• Far cheaper per tonne than Al!' },
    { w: 720 });

  d.shot(0, { set: 'room', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('bf_raw') - 0.05, { set: 'stage', cast: { mole: { x: 205, y: 475, s: 0.96, mood: 'smug' } } })
    .shot(at('bf_coke') - 0.05, { set: 'stage', cast: { joule: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('bf_red') - 0.05, { set: 'stage', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('bf_slag') - 0.05, { set: 'stage', cast: { cell: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('al_cryo') - 0.05, { set: 'stage', cast: { joule: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('al_elec') - 0.05, { set: 'stage', cast: { mole: { x: 205, y: 475, s: 0.96, mood: 'smug' } } })
    .shot(at('al_cost') - 0.05, { conf: 'rohan', cast: { rohan: { x: 245, y: 455, s: 1.0, mood: 'happy' } } });

  d.pop(cBound, at('boundary') + 0.05, end('boundary') + 0.2, 780, 382);
  d.pop(bfG, at('bf_raw') + 0.05, end('bf_slag') + 0.2, 780, 388);
  d.pop(alG, at('al_cryo') + 0.05, end('al_elec') + 0.2, 780, 388);
  d.pop(costCmp, at('al_cost') + 0.05, end('al_cost') + 0.3, 785, 375);

  return t => {
    d.upd(t);
    if (t >= at('bf_raw') && t <= end('bf_slag') + 0.3) {
      coBub.upd(t, 1);
      pellets.forEach(p => {
        const u = (t * 0.65 + p.ph) % 1;
        attr(p.el, 'cy', lerp(-162, -124, u));
      });
      const stepIdx = t >= at('bf_slag') - 0.05 ? 3 : (t >= at('bf_red') - 0.05 ? 2 : (t >= at('bf_coke') - 0.05 ? 1 : 0));
      bfCardEls.forEach((cg, i) => op(cg, i <= stepIdx ? (i === stepIdx ? 1 : 0.42) : 0.14));
      attr(z1, 'opacity', stepIdx === 1 ? 1 : 0.68);
      attr(z2, 'opacity', stepIdx === 1 ? 1 : 0.68);
      attr(z3, 'opacity', stepIdx === 2 ? 1 : 0.65);
      attr(slagLayer, 'opacity', stepIdx === 3 ? 1 : 0.58);
      attr(ironLayer, 'opacity', stepIdx >= 2 ? 1 : 0.58);
      setText(bfHead, stepIdx === 3
        ? 'LIMESTONE REMOVES SANDY SILICA (SiO₂) AS FLOATING SLAG!'
        : (stepIdx === 2 ? 'UPPER ZONE REDUCTION:  Fe₂O₃ + 3CO → 2Fe + 3CO₂'
        : (stepIdx === 1 ? 'COKE BURNS FOR HEAT & GENERATES CARBON MONOXIDE (CO)'
                         : 'BLAST FURNACE — EXTRACTING IRON FROM HAEMATITE (Fe₂O₃)')));
    }
    if (t >= at('al_cryo') && t <= end('al_elec') + 0.3) {
      const inElec = t >= at('al_elec') - 0.05;
      const dropP = P(t, mid('al_cryo', 0.3), 1.6);
      alTherm.set(lerp(0.95, 0.44, dropP));
      op(tCryo, clamp((dropP - 0.25) * 2));
      op(cryoChip, clamp((dropP - 0.45) * 2.5));
      op(alEqBar, inElec ? 1 : 0.22);
      o2Bub.upd(t, inElec ? 1 : 0.3);
      const shrink = inElec ? P(t, mid('al_elec', 0.45), 2.0) : 0;
      anodes.forEach(a => attr(a, 'height', lerp(84, 50, shrink)));
      co2Puffs.forEach(p => {
        op(p.cg, inElec && t >= mid('al_elec', 0.4) ? 1 : 0);
        if (inElec && t >= mid('al_elec', 0.4)) {
          const u = (t * 0.48 + p.ph) % 1;
          tr(p.cg, p.px + Math.sin(t * 3 + p.ph * 8) * 10, lerp(-76, -142, u));
          p.cg.style.opacity = (Math.sin(u * Math.PI) * 0.95).toFixed(3);
        }
      });
      attr(alPool, 'opacity', inElec ? 1 : 0.68);
      setText(alHead, inElec
        ? 'ELECTRODES & BURNING CARBON ANODES (C + O₂ → CO₂)'
        : 'ALUMINIUM EXTRACTION — BAUXITE (Al₂O₃) IN MOLTEN CRYOLITE');
    }
  };
});
