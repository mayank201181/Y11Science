/* Scene 1: Electrolysis, PANIC & OIL RIG.
   SHOWPIECE 1: Animated Electrolytic Cell showing e- ONLY in top external wire (from anode through d.c. supply
   to cathode) & Cations (+) -> Cathode (-) / Anions (-) -> Anode (+) inside the electrolyte, slamming
   NO ELECTRONS IN SOLUTION! Plus Definition card, PANIC battery panel, Ion migration, OIL RIG, and Inert vs Active. */
scene('basics', S => {
  const { at, end, mid } = S;
  const d = sci11Director(S);

  d.add('room', sci11Room(d.bg));
  d.add('stage', sci11StageBg(d.bg));
  d.who('rohan'); d.who('dr_patel'); d.who('mole'); d.who('joule'); d.who('cell');

  // 1. Definition card ('def')
  const cDef = sci11Card(d.fg,
    '**ELECTROLYSIS:** decomposing an ionic compound with a **d.c. (direct current)** supply.\n• **Electrolyte:** ionic compound that is **molten** or **aqueous** so ions move freely\n• Solid salt **DOES** contain ions — they are simply fixed in position!',
    { w: 710, size: 23.5, tab: 'ELECTROLYSIS & ELECTROLYTE', tabCol: '#0F766E', stroke: SCI11.accent, boldFill: '#FFE45C' });

  // 2. PANIC Electrode Decoder ('panic')
  const panG = G(d.fg);
  E('rect', { x: -355, y: -228, width: 710, height: 456, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.gold, 'stroke-width': 4 }, panG);
  T(panG, 0, -182, 'ELECTRODES — LOCK IN  P · A · N · I · C', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Top d.c. cell symbol wired to two electrode blocks
  const pCell = cellSym(panG, { cells: 2 }); tr(pCell, 0, -108, 0.9);
  T(panG, 0, -148, 'd.c. power supply', { size: 17, weight: 700, anchor: 'middle', fill: '#94A3B8', font: FB });
  E('path', { d: 'M-58,-108 L-172,-108 L-172,-32 M58,-108 L172,-108 L172,-32', fill: 'none', stroke: '#CBD5E1', 'stroke-width': 4.5, 'stroke-linejoin': 'round' }, panG);

  // Left: Anode (+)
  E('rect', { x: -318, y: -32, width: 292, height: 186, rx: 16, fill: 'rgba(56,189,248,0.12)', stroke: '#38BDF8', 'stroke-width': 3 }, panG);
  E('rect', { x: -186, y: -16, width: 28, height: 84, rx: 5, fill: '#475569', stroke: '#38BDF8', 'stroke-width': 3 }, panG);
  T(panG, -172, 34, '+', { size: 32, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(panG, -172, 102, 'POSITIVE IS ANODE', { size: 21, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(panG, -172, 134, 'Connected to (+) d.c. terminal', { size: 17, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });

  // Right: Cathode (-)
  E('rect', { x: 26, y: -32, width: 292, height: 186, rx: 16, fill: 'rgba(86,214,155,0.12)', stroke: '#56D69B', 'stroke-width': 3 }, panG);
  E('rect', { x: 158, y: -16, width: 28, height: 84, rx: 5, fill: '#475569', stroke: '#56D69B', 'stroke-width': 3 }, panG);
  T(panG, 172, 34, '−', { size: 32, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(panG, 172, 102, 'NEGATIVE IS CATHODE', { size: 21, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(panG, 172, 134, 'Connected to (−) d.c. terminal', { size: 17, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });

  const panChip = chip(panG, 'P·A·N·I·C  =  Positive is Anode,  Negative is Cathode', { size: 19, fill: '#1E293B', stroke: '#FFE45C', sw: 2.5, color: '#FFE45C' });
  tr(panChip, 0, 188);

  // 3. Opposite Charges Attract — Ion Migration ('ions')
  const ionG = G(d.fg);
  E('rect', { x: -355, y: -222, width: 710, height: 444, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.violet, 'stroke-width': 4 }, ionG);
  T(ionG, 0, -178, 'OPPOSITE CHARGES ATTRACT — WHERE EACH ION MARCHES', { size: 19.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left Anode (+) pillar & Right Cathode (-) pillar
  E('rect', { x: -306, y: -124, width: 54, height: 264, rx: 10, fill: '#0C4A6E', stroke: '#38BDF8', 'stroke-width': 3.5 }, ionG);
  T(ionG, -279, -86, '+', { size: 36, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(ionG, -279, 106, 'ANODE', { size: 14, weight: 800, anchor: 'middle', fill: '#38BDF8' });

  E('rect', { x: 252, y: -124, width: 54, height: 264, rx: 10, fill: '#14532D', stroke: '#56D69B', 'stroke-width': 3.5 }, ionG);
  T(ionG, 279, -86, '−', { size: 36, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(ionG, 279, 106, 'CATHODE', { size: 12.5, weight: 800, anchor: 'middle', fill: '#56D69B' });

  // Top lane: Cations (+) -> Cathode (-)
  const catArr = arrow(ionG, -145, -52, 224, -52, { color: '#A78BFA', width: 6 });
  T(ionG, 20, -86, 'CATIONS (+)  →  NEGATIVE CATHODE (−)', { size: 19, weight: 800, anchor: 'middle', fill: '#C4B5FD' });
  const catOrb = G(ionG);
  E('circle', { r: 26, fill: ball('#A78BFA', '#6D28D9'), stroke: '#FFFFFF', 'stroke-width': 2.5 }, catOrb);
  T(catOrb, 0, 8, 'M⁺', { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF' });

  // Bottom lane: Anions (-) -> Anode (+)
  const anArr = arrow(ionG, 145, 58, -224, 58, { color: '#FB7185', width: 6 });
  T(ionG, -20, 24, 'ANIONS (−)  →  POSITIVE ANODE (+)', { size: 19, weight: 800, anchor: 'middle', fill: '#FDA4AF' });
  const anOrb = G(ionG);
  E('circle', { r: 26, fill: ball('#FB7185', '#BE123C'), stroke: '#FFFFFF', 'stroke-width': 2.5 }, anOrb);
  T(anOrb, 0, 8, 'X⁻', { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF' });

  T(ionG, 0, 178, 'Memory tip: CATions go to CAThode · ANions go to ANode!', { size: 19, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  // 4. SHOWPIECE 1: Animated Electrolytic Cell — e- ONLY in wire, IONS ONLY in liquid ('carriers')
  const cellG = G(d.fg);
  E('rect', { x: -358, y: -240, width: 716, height: 480, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.accent, 'stroke-width': 4 }, cellG);
  T(cellG, 0, -200, 'ANIMATED ELECTROLYTIC CELL — FULL CHARGE-CARRIER MAP', { size: 19.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // External wire path: electrons flow from ANODE (+, left) UP, across top through d.c. supply, DOWN into CATHODE (-, right)
  const extWire = wire(cellG, [
    [-148, -68], [-148, -148], [148, -148], [148, -68],
  ], { color: '#CBD5E1', dotColor: '#FFE45C', dot: 6.5, spacing: 48, on: 1 });
  const dcBat = cellSym(cellG, { cells: 2 }); tr(dcBat, 0, -148, 0.72);
  // Small wire electron banner
  const ePill = chip(cellG, 'e⁻ flow ONLY in external wire & electrodes →', { size: 16.5, h: 32, fill: '#1E293B', stroke: '#FFE45C', sw: 2, color: '#FFE45C' });
  tr(ePill, 0, -104);

  // Beaker holding electrolyte
  const bk = beaker(cellG, 410, 184, { level: 0.80, liquid: '#0EA5E9', opacity: 0.24, marks: false });
  tr(bk, 0, 16);
  // Graphite electrodes dipping in
  E('rect', { x: -162, y: -76, width: 28, height: 158, rx: 5, fill: '#475569', stroke: '#38BDF8', 'stroke-width': 3 }, cellG);
  T(cellG, -148, -42, '+', { size: 28, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(cellG, -264, 4, 'ANODE (+)\n(loses e⁻\nto wire)', { size: 16, weight: 800, anchor: 'middle', fill: '#38BDF8' });

  E('rect', { x: 134, y: -76, width: 28, height: 158, rx: 5, fill: '#475569', stroke: '#56D69B', 'stroke-width': 3 }, cellG);
  T(cellG, 148, -42, '−', { size: 28, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(cellG, 264, 4, 'CATHODE (−)\n(receives e⁻\nfrom wire)', { size: 16, weight: 800, anchor: 'middle', fill: '#56D69B' });

  // Moving cations (+) rightwards & anions (-) leftwards inside beaker
  const mIons = [];
  for (let i = 0; i < 4; i++) {
    const cg = G(cellG);
    E('circle', { r: 16, fill: '#A78BFA', stroke: '#FFFFFF', 'stroke-width': 2 }, cg);
    T(cg, 0, 5.5, 'M⁺', { size: 13, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    mIons.push({ g: cg, dir: 1, y: -18 + i * 28, ph: i * 0.25 });

    const ag = G(cellG);
    E('circle', { r: 16, fill: '#FB7185', stroke: '#FFFFFF', 'stroke-width': 2 }, ag);
    T(ag, 0, 5.5, 'X⁻', { size: 13, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    mIons.push({ g: ag, dir: -1, y: -4 + i * 28, ph: i * 0.25 + 0.12 });
  }
  T(cellG, 0, 134, 'Inside electrolyte: Cations (+) → Cathode (−)  ·  Anions (−) → Anode (+)', { size: 16.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });

  const noEStamp = sci11Stamp(cellG, 'NO ELECTRONS IN SOLUTION!', '#EF4444');
  tr(noEStamp, 0, 190, 0.45);

  // 5. Discharge & OIL RIG ('discharge')
  const cDis = sci11Card(d.fg,
    '**DISCHARGE:** an ion reaches an electrode and **gains or loses electrons** to become a neutral atom or molecule.\n• **O**xidation **I**s **L**oss of electrons (**OIL**)\n• **R**eduction **I**s **G**ain of electrons (**RIG**)',
    { w: 710, size: 24, tab: 'DISCHARGE & OIL RIG', tabCol: '#6D28D9', stroke: SCI11.violet, boldFill: '#FFE45C' });

  // 6. Cathode Reduction vs Anode Oxidation ('where')
  const oilCmp = sci11Compare(d.fg,
    { title: 'CATHODE (−) · REDUCTION', col: SCI11.good, body: '• Attracts positive **cations (+)**\n• Cations **GAIN electrons** (RIG)\n• Write **e⁻ on the LEFT**\n• e.g. **Pb²⁺ + 2e⁻ → Pb**' },
    { title: 'ANODE (+) · OXIDATION', col: SCI11.sky, body: '• Attracts negative **anions (−)**\n• Anions **LOSE electrons** (OIL)\n• Write **e⁻ on the RIGHT**\n• e.g. **2Br⁻ → Br₂ + 2e⁻**' },
    { w: 720 });

  // 7. Inert vs Active Electrodes preview ('inert')
  const inCmp = sci11Compare(d.fg,
    { title: 'INERT ELECTRODES', col: SCI11.accent, body: '• **Carbon (graphite)** or **platinum**\n• Conduct current cleanly\n• Do **NOT react** with electrolyte or products' },
    { title: 'ACTIVE ELECTRODES', col: SCI11.gold, body: '• Same metal as cation in solution (e.g. **Cu in CuSO₄**)\n• **Anode dissolves** into solution\n• Used in **electroplating** & **refining**' },
    { w: 720 });

  d.shot(0, { set: 'room', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('panic') - 0.05, { set: 'stage', cast: { joule: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('ions') - 0.05, { set: 'stage', cast: { mole: { x: 205, y: 475, s: 0.96, mood: 'smug' } } })
    .shot(at('carriers') - 0.05, { set: 'stage', cast: { joule: { x: 205, y: 475, s: 0.96, mood: 'annoyed' } } })
    .shot(at('discharge') - 0.05, { set: 'room', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('where') - 0.05, { conf: 'mole', cast: { mole: { x: 245, y: 440, s: 1.0, mood: 'smug' } } })
    .shot(at('inert') - 0.05, { set: 'room', cast: { cell: { x: 205, y: 475, s: 0.96, mood: 'happy' } } });

  d.shake(mid('carriers', 0.55), 8);

  d.pop(cDef, at('def') + 0.06, end('def') + 0.2, 780, 365);
  d.pop(panG, at('panic') + 0.05, end('panic') + 0.2, 780, 385);
  d.pop(ionG, at('ions') + 0.05, end('ions') + 0.2, 780, 385);
  d.pop(cellG, at('carriers') + 0.05, end('carriers') + 0.2, 780, 388);
  d.pop(cDis, at('discharge') + 0.06, end('discharge') + 0.2, 780, 365);
  d.pop(oilCmp, at('where') + 0.06, end('where') + 0.2, 785, 375);
  d.pop(inCmp, at('inert') + 0.06, end('inert') + 0.3, 780, 375);

  return t => {
    d.upd(t);
    if (t >= at('ions') && t <= end('ions') + 0.3) {
      const u = (t * 0.45) % 1;
      tr(catOrb, lerp(-145, 200, ease(u)), -52);
      tr(anOrb, lerp(145, -200, ease(u)), 58);
      catArr.set(P(t, at('ions') + 0.1, 0.5));
      anArr.set(P(t, at('ions') + 0.35, 0.5));
    }
    if (t >= at('carriers') && t <= end('carriers') + 0.3) {
      extWire.upd(t, 78);
      mIons.forEach(ion => {
        const u = ((t * 0.35 + ion.ph) % 1);
        const x = ion.dir > 0 ? lerp(-105, 105, u) : lerp(105, -105, u);
        tr(ion.g, x, ion.y + Math.sin(t * 3 + ion.ph * 8) * 5);
      });
      if (t >= mid('carriers', 0.52)) noEStamp.set(P(t, mid('carriers', 0.52), 0.35, linear));
      else op(noEStamp, 0);
    }
  };
});
