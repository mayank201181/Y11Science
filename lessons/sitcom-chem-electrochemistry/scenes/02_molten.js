/* Scene 2: Molten electrolysis & aluminium extraction.
   SHOWPIECE 2A: Animated Molten PbBr2 Beaker (~400 C, silvery liquid Pb at cathode, orange-brown Br2 fumes at anode).
   SHOWPIECE 2B/2C: Industrial Hall-Heroult Al2O3 + Cryolite Cell showing ~2050 C -> ~950 C temperature drop,
   Al3+ + 3e- -> Al molten tapping & 2O2- -> O2 + 4e-, plus visibly SHRINKING hot carbon anodes burning away (C + O2 -> CO2)! */
scene('molten', S => {
  const { at, end, mid } = S;
  const d = sci11Director(S);

  d.add('room', sci11Room(d.bg));
  d.add('stage', sci11StageBg(d.bg));
  d.who('rohan'); d.who('dr_patel'); d.who('mole'); d.who('joule'); d.who('cell');

  // 1. Pure molten rule card ('pure')
  const cPure = sci11Card(d.fg,
    '**MOLTEN IONIC COMPOUNDS — ZERO COMPETITION!**\n• No water present → ONLY the salt’s own two ions exist\n• **Metal cation (+)** ALWAYS discharged at **cathode (−)**\n• **Non-metal anion (−)** ALWAYS discharged at **anode (+)**',
    { w: 710, size: 24, tab: 'MOLTEN RULE', tabCol: '#0F766E', stroke: SCI11.accent, boldFill: '#FFE45C' });

  // 2. SHOWPIECE 2A: Animated Molten PbBr2 Cell ('pbbr')
  const pbG = G(d.fg);
  E('rect', { x: -356, y: -238, width: 712, height: 476, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.gold, 'stroke-width': 4 }, pbG);
  T(pbG, 0, -198, 'MOLTEN LEAD(II) BROMIDE (PbBr₂)  ·  ~400 °C · CARBON ELECTRODES', { size: 18.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const pbWire = wire(pbG, [[-145, -72], [-145, -148], [145, -148], [145, -72]], { color: '#CBD5E1', dotColor: '#FFE45C', spacing: 46 });
  const pbBat = cellSym(pbG, { cells: 2 }); tr(pbBat, 0, -148, 0.70);

  const pbBk = beaker(pbG, 390, 174, { level: 0.78, liquid: '#B45309', opacity: 0.35, marks: false });
  tr(pbBk, 0, 4);
  const pbHeat = heatWaves(pbG, { n: 4, h: 28, spacing: 36, color: '#FF8A3D' }); tr(pbHeat, 0, 134);

  // Anode (+, left) & Cathode (-, right)
  E('rect', { x: -158, y: -80, width: 26, height: 146, rx: 5, fill: '#475569', stroke: '#38BDF8', 'stroke-width': 3 }, pbG);
  T(pbG, -145, -48, '+', { size: 26, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: 132, y: -80, width: 26, height: 146, rx: 5, fill: '#475569', stroke: '#56D69B', 'stroke-width': 3 }, pbG);
  T(pbG, 145, -48, '−', { size: 26, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Orange-brown Br2 bubbles rising from anode
  const brBub = bubbles(pbG, -172, -112, 54, 142, { n: 9, r: 8, speed: 0.45, color: '#FB923C', fill: 'rgba(234,88,12,0.55)', seed: 23 });
  // Growing silvery molten Pb bead at cathode bottom
  const pbBead = E('ellipse', { cx: 145, cy: 78, rx: 32, ry: 11, fill: '#CBD5E1', stroke: '#F8FAFC', 'stroke-width': 2.5 }, pbG);

  // Moving Pb2+ and Br- ions
  const pbIons = [];
  for (let i = 0; i < 3; i++) {
    const p = G(pbG);
    E('circle', { r: 16, fill: '#A78BFA', stroke: '#FFFFFF', 'stroke-width': 2 }, p);
    T(p, 0, 5, 'Pb²⁺', { size: 11.5, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    pbIons.push({ g: p, dir: 1, y: -22 + i * 34, ph: i * 0.33 });

    const b = G(pbG);
    E('circle', { r: 16, fill: '#EA580C', stroke: '#FFFFFF', 'stroke-width': 2 }, b);
    T(b, 0, 5, 'Br⁻', { size: 12, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    pbIons.push({ g: b, dir: -1, y: -6 + i * 34, ph: i * 0.33 + 0.17 });
  }

  // Equation boxes bottom left & right
  E('rect', { x: -336, y: 150, width: 324, height: 72, rx: 12, fill: 'rgba(234,88,12,0.16)', stroke: '#FB923C', 'stroke-width': 2.5 }, pbG);
  T(pbG, -174, 178, 'ANODE (+):  2Br⁻ → Br₂ + 2e⁻', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FDBA74' });
  T(pbG, -174, 206, 'Orange-brown bromine gas', { size: 16, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });

  E('rect', { x: 12, y: 150, width: 324, height: 72, rx: 12, fill: 'rgba(86,214,155,0.14)', stroke: '#56D69B', 'stroke-width': 2.5 }, pbG);
  T(pbG, 174, 178, 'CATHODE (−):  Pb²⁺ + 2e⁻ → Pb', { size: 17.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(pbG, 174, 206, 'Silvery liquid lead (MP 327 °C)', { size: 16, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });

  // 3. Diatomic Halogen Trap ('diatom')
  const diaCmp = sci11Compare(d.fg,
    { title: '✗  COMMON EXAM SLIP', col: SCI11.bad, body: 'Writing **Br⁻ → Br + e⁻**\n• Loses the mark immediately!\n• Bromine & chlorine NEVER exist as single atoms!' },
    { title: '✓  DIATOMIC HALOGENS', col: SCI11.good, body: 'Halogens form **diatomic molecules** (**Br₂, Cl₂, I₂**):\n• **2Br⁻ → Br₂ + 2e⁻**\n• Molten CaCl₂: **2Cl⁻ → Cl₂ + 2e⁻**' },
    { w: 720 });

  // 4. Why Electrolysis for Aluminium ('whyal')
  const whyG = G(d.fg);
  E('rect', { x: -355, y: -222, width: 710, height: 444, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.sky, 'stroke-width': 4 }, whyG);
  T(whyG, 0, -176, 'WHY EXTRACT ALUMINIUM BY ELECTROLYSIS?', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const ladder = [
    ['K · Na · Ca · Mg · Al', 'MORE REACTIVE THAN CARBON → ELECTROLYSIS', '#FB7185', -96],
    ['CARBON  (C)', 'Reduction boundary (smelting cutoff)', '#FFE45C', 0],
    ['Zn · Fe · Pb · Cu', 'Less reactive than carbon → reduce with C', '#56D69B', 96],
  ];
  ladder.forEach(([mets, note, col, y]) => {
    E('rect', { x: -318, y: y - 34, width: 636, height: 68, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.8 }, whyG);
    T(whyG, -296, y + 7, mets, { size: 21, weight: 800, fill: col });
    T(whyG, 298, y + 7, note, { size: 16.5, weight: 700, anchor: 'end', fill: '#F8FAFC', font: FB });
  });
  T(whyG, 0, 178, 'Carbon CANNOT reduce Al₂O₃ → Must electrolyse purified molten Al₂O₃!', { size: 18, weight: 800, anchor: 'middle', fill: '#38BDF8', font: FB });

  // 5. SHOWPIECE 2B/2C: Industrial Hall-Heroult Al2O3 + Cryolite Cell ('cryo' + 'al_eq' + 'burn')
  const alG = G(d.fg);
  E('rect', { x: -358, y: -240, width: 716, height: 480, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.gold, 'stroke-width': 4 }, alG);
  const alHead = T(alG, 0, -200, 'ALUMINIUM EXTRACTION — Al₂O₃ DISSOLVED IN MOLTEN CRYOLITE', { size: 18.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Industrial Steel Shell + Carbon Cathode Lining (left/center area: x -320..120)
  E('rect', { x: -316, y: -96, width: 416, height: 224, rx: 14, fill: '#334155', stroke: '#94A3B8', 'stroke-width': 3.5 }, alG);
  // Carbon lining = Cathode (-)
  E('path', { d: 'M-298,-86 L-298,110 L82,110 L82,-86 L62,-86 L62,90 L-278,90 L-278,-86 Z', fill: '#1E293B', stroke: '#56D69B', 'stroke-width': 3 }, alG);
  // Molten Al2O3 + Cryolite bath
  E('rect', { x: -276, y: -62, width: 336, height: 120, fill: '#EA580C', opacity: 0.45 }, alG);
  T(alG, -108, 12, 'Molten Al₂O₃ + Cryolite (Na₃AlF₆)', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FEF3C7' });

  // Molten Al pool at bottom of cathode lining + tapping spout
  const alPool = E('rect', { x: -276, y: 56, width: 336, height: 32, fill: '#CBD5E1', stroke: '#F8FAFC', 'stroke-width': 2 }, alG);
  T(alG, -108, 78, 'Molten Al (sinks & tapped off)', { size: 14.5, weight: 800, anchor: 'middle', fill: '#0F172A' });
  T(alG, -108, 122, 'Carbon lining = CATHODE (−)', { size: 15.5, weight: 800, anchor: 'middle', fill: '#56D69B' });

  // Top busbar + 3 hanging carbon block ANODES (+) that visibly shrink during 'burn'!
  E('rect', { x: -244, y: -158, width: 272, height: 14, rx: 5, fill: '#94A3B8' }, alG);
  T(alG, -108, -166, 'Carbon blocks = ANODES (+)', { size: 15.5, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  const anodeBlocks = [-206, -124, -42].map(bx => {
    E('line', { x1: bx + 18, y1: -144, x2: bx + 18, y2: -112, stroke: '#CBD5E1', 'stroke-width': 5 }, alG);
    return E('rect', { x: bx, y: -114, width: 36, height: 86, rx: 4, fill: '#475569', stroke: '#38BDF8', 'stroke-width': 2.5 }, alG);
  });

  // Rising O2 bubbles & CO2 puffs from anodes
  const o2Bub = bubbles(alG, -220, -135, 224, 98, { n: 10, r: 6.5, speed: 0.42, color: '#FF6B5C', fill: 'rgba(255,107,92,0.45)', seed: 31 });
  const co2Puffs = [-188, -106, -24].map((px, i) => {
    const cg = G(alG);
    E('circle', { r: 16, fill: 'rgba(148,163,184,0.42)', stroke: '#CBD5E1', 'stroke-width': 2 }, cg);
    T(cg, 0, 5, 'CO₂', { size: 11.5, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    return { cg, px, ph: i * 0.33 };
  });

  // Right-side dynamic info panel (x 122..340)
  const therm = thermometer(alG, 168, '#EF4444'); tr(therm, 164, 72);
  const tOld = T(alG, 256, -74, 'Pure Al₂O₃:\n~2050 °C', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  const tNew = T(alG, 256, 10, '+ Cryolite:\n~950 °C ✓', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const cryoSave = chip(alG, 'SAVES ENERGY!', { size: 15.5, h: 34, fill: '#14532D', stroke: '#56D69B', sw: 2, color: '#FFFFFF' });
  tr(cryoSave, 232, 92);

  // Bottom equation / burn strip inside Hall-Heroult panel
  const eqBar = G(alG);
  E('rect', { x: -336, y: 146, width: 326, height: 74, rx: 12, fill: 'rgba(86,214,155,0.14)', stroke: '#56D69B', 'stroke-width': 2.5 }, eqBar);
  T(eqBar, -173, 174, 'CATHODE (−): Al³⁺ + 3e⁻ → Al', { size: 17, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(eqBar, -173, 202, 'Reduction (liquid Al tapped off)', { size: 15.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });

  E('rect', { x: 10, y: 146, width: 326, height: 74, rx: 12, fill: 'rgba(56,189,248,0.14)', stroke: '#38BDF8', 'stroke-width': 2.5 }, eqBar);
  T(eqBar, 173, 174, 'ANODE (+): 2O²⁻ → O₂ + 4e⁻', { size: 17, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(eqBar, 173, 202, 'Oxidation (hot oxygen gas)', { size: 15.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });

  const burnBar = G(alG);
  E('rect', { x: -336, y: 146, width: 672, height: 74, rx: 12, fill: 'rgba(185,28,28,0.22)', stroke: '#EF4444', 'stroke-width': 3 }, burnBar);
  T(burnBar, 0, 176, 'HOT O₂ BURNS CARBON ANODES:   C + O₂ → CO₂', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(burnBar, 0, 204, 'Anodes shrink & must be replaced regularly (running cost + CO₂ emissions!)', { size: 16, weight: 700, anchor: 'middle', fill: '#FECACA', font: FB });

  const burnStamp = sci11Stamp(alG, 'ANODES BURN AWAY!', '#EF4444');
  tr(burnStamp, 214, -8, 0.36);

  // 6. Electron-Cancel Overall Balance Card ('overall')
  const ovG = G(d.fg);
  E('rect', { x: -355, y: -206, width: 710, height: 412, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.accent, 'stroke-width': 4 }, ovG);
  T(ovG, 0, -160, 'ELECTRON CONSERVATION CHECK — MOLTEN Al₂O₃', { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const ovRows = [
    ['CATHODE  ×4', '4Al³⁺  +  12e⁻  →  4Al', '#56D69B', -78],
    ['ANODE  ×3', '6O²⁻  →  3O₂  +  12e⁻', '#38BDF8', 4],
    ['OVERALL', '4Al³⁺  +  6O²⁻  →  4Al  +  3O₂', '#FFE45C', 108],
  ];
  ovRows.forEach(([tag, eq, col, y]) => {
    E('rect', { x: -322, y: y - 30, width: 644, height: 62, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.5 }, ovG);
    T(ovG, -296, y + 8, tag, { size: 18.5, weight: 800, fill: col });
    T(ovG, 36, y + 8, eq, { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  });
  T(ovG, 0, 56, '12e⁻ gained = 12e⁻ lost  →  CANCEL CLEANLY!', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FB7185' });
  T(ovG, 0, 174, 'Atoms: 4 Al & 6 O both sides  ·  Total charge: +12 − 12 = 0 both sides ✓', { size: 17, weight: 700, anchor: 'middle', fill: '#56D69B', font: FB });

  d.shot(0, { set: 'room', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('pbbr') - 0.05, { set: 'stage', cast: { mole: { x: 205, y: 475, s: 0.96, mood: 'smug' } } })
    .shot(at('diatom') - 0.05, { conf: 'rohan', cast: { rohan: { x: 245, y: 455, s: 1.0, mood: 'shock' } } })
    .shot(at('whyal') - 0.05, { set: 'room', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('cryo') - 0.05, { set: 'stage', cast: { joule: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('aleq') - 0.05, { set: 'stage', cast: { mole: { x: 205, y: 475, s: 0.96, mood: 'smug' } } })
    .shot(at('burn') - 0.05, { set: 'stage', cast: { cell: { x: 205, y: 475, s: 0.96, mood: 'annoyed' } } })
    .shot(at('overall') - 0.05, { set: 'room', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'happy' } } });

  d.shake(mid('burn', 0.45), 7);

  d.pop(cPure, at('pure') + 0.06, end('pure') + 0.2, 780, 365);
  d.pop(pbG, at('pbbr') + 0.05, end('pbbr') + 0.2, 780, 388);
  d.pop(diaCmp, at('diatom') + 0.06, end('diatom') + 0.2, 785, 375);
  d.pop(whyG, at('whyal') + 0.05, end('whyal') + 0.2, 780, 385);
  d.pop(alG, at('cryo') + 0.05, end('burn') + 0.2, 780, 388);
  d.pop(ovG, at('overall') + 0.06, end('overall') + 0.3, 780, 380);

  return t => {
    d.upd(t);
    if (t >= at('pbbr') && t <= end('pbbr') + 0.3) {
      pbWire.upd(t, 72);
      pbHeat.upd(t);
      brBub.upd(t, 1);
      const grow = P(t, mid('pbbr', 0.25), 1.6);
      attr(pbBead, 'rx', lerp(14, 34, grow));
      pbIons.forEach(ion => {
        const u = (t * 0.35 + ion.ph) % 1;
        const x = ion.dir > 0 ? lerp(-102, 102, u) : lerp(102, -102, u);
        tr(ion.g, x, ion.y + Math.sin(t * 3 + ion.ph * 6) * 5);
      });
    }
    if (t >= at('cryo') && t <= end('burn') + 0.3) {
      const inAl = t >= at('aleq') - 0.05;
      const inBurn = t >= at('burn') - 0.05;
      // Thermometer drops from 2050 -> 950 during 'cryo'
      const dropP = P(t, mid('cryo', 0.35), 1.5);
      therm.set(lerp(0.95, 0.45, dropP));
      op(therm, inBurn ? 0 : 1);
      op(tOld, inBurn ? 0 : 1);
      op(tNew, inBurn ? 0 : clamp((dropP - 0.3) * 2));
      op(cryoSave, inBurn ? 0 : clamp((dropP - 0.5) * 2.5));

      op(eqBar, inAl && !inBurn ? 1 : 0);
      op(burnBar, inBurn ? 1 : 0);
      o2Bub.upd(t, inAl ? 1 : 0.25);

      // Anodes visibly shrink during 'burn'
      const shrink = inBurn ? P(t, at('burn') + 0.2, 2.2) : 0;
      anodeBlocks.forEach(b => attr(b, 'height', lerp(86, 48, shrink)));

      co2Puffs.forEach(p => {
        op(p.cg, inBurn ? 1 : 0);
        if (inBurn) {
          const u = (t * 0.45 + p.ph) % 1;
          tr(p.cg, p.px + Math.sin(t * 3 + p.ph * 8) * 10, lerp(-75, -142, u));
          p.cg.style.opacity = (Math.sin(u * Math.PI) * 0.95).toFixed(3);
        }
      });

      if (inBurn && t >= mid('burn', 0.42)) burnStamp.set(P(t, mid('burn', 0.42), 0.35, linear));
      else op(burnStamp, 0);

      setText(alHead, inBurn
        ? 'WHY CARBON ANODES MUST BE REPLACED REGULARLY!'
        : (inAl ? 'HALL-HÉROULT CELL — CATHODE & ANODE HALF-EQUATIONS'
                : 'ALUMINIUM EXTRACTION — Al₂O₃ DISSOLVED IN MOLTEN CRYOLITE'));
      attr(alPool, 'opacity', inAl ? 1 : 0.65);
    }
  };
});
