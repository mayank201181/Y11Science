/* Scene 1: Charge, current, voltage & static electricity.
   Metal Wire Cutaway (e⁻ - to + vs conventional + to -, I = Q/t) ->
   Animated Series Loop with Ammeter (SERIES) & Voltmeter (PARALLEL) stamping CURRENT IS NEVER USED UP! ->
   Voltage 1 V = 1 J/C, E = QV, e.m.f. vs p.d. -> Worked Example (2 A × 300 s = 600 C, 6 V) ->
   Static Polythene + Wool Friction Transfer (ONLY ELECTRONS!) -> Parallel-Plate Electric Field & Induction ->
   Electrostatic Spray Painting vs Refuelling Earthing Wire. */
scene('charge', S => {
  const { at, end, mid } = S;
  const d = sci11Director(S);

  d.add('room', sci11Room(d.bg));
  d.add('stage', sci11StageBg(d.bg));
  d.who('rohan'); d.who('dr_patel'); d.who('joule'); d.who('mole');

  // 1. Current & Metal Electron Drift ('curr')
  const currPanel = G(d.fg);
  E('rect', { x: -358, y: -222, width: 716, height: 444, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.gold, 'stroke-width': 4 }, currPanel);
  T(currPanel, 0, -176, 'ELECTRIC CURRENT: RATE OF FLOW OF CHARGE', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const eqChip = chip(currPanel, 'I = Q ÷ t    (Q = I × t)    ·    1 A = 1 C/s', { size: 22, fill: '#0F2433', stroke: '#38BDF8', sw: 3, color: '#FFFFFF' });
  tr(eqChip, 0, -122);
  T(currPanel, 0, -74, 'I = current (A)   ·   Q = charge (C)   ·   t = time (s)', { size: 17, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // Metal wire cylinder cutaway: - terminal on left, + terminal on right
  E('rect', { x: -310, y: -44, width: 620, height: 112, rx: 18, fill: '#1E293B', stroke: '#94A3B8', 'stroke-width': 3.5 }, currPanel);
  E('rect', { x: -326, y: -32, width: 44, height: 88, rx: 8, fill: '#0284C7', stroke: '#BAE6FD', 'stroke-width': 2.5 }, currPanel);
  T(currPanel, -304, 22, '−', { size: 34, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  E('rect', { x: 282, y: -32, width: 44, height: 88, rx: 8, fill: '#DC2626', stroke: '#FECACA', 'stroke-width': 2.5 }, currPanel);
  T(currPanel, 304, 22, '+', { size: 34, weight: 800, anchor: 'middle', fill: '#FFFFFF' });

  // Fixed positive metal ions inside lattice
  for (let i = 0; i < 6; i++) {
    const ix = -225 + i * 90;
    [-12, 34].forEach(iy => {
      E('circle', { cx: ix, cy: iy, r: 15, fill: 'rgba(239,68,68,0.28)', stroke: '#F87171', 'stroke-width': 2 }, currPanel);
      T(currPanel, ix, iy + 6, '+', { size: 18, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
    });
  }
  // Animated delocalised electrons drifting left (- ) to right (+)
  const eDots = [];
  for (let i = 0; i < 8; i++) {
    const eg = G(currPanel);
    E('circle', { r: 10, fill: '#38BDF8', stroke: '#E0F2FE', 'stroke-width': 2 }, eg);
    T(eg, 0, 4, 'e⁻', { size: 11, weight: 800, anchor: 'middle', fill: '#0C1826' });
    eDots.push({ el: eg, y: i % 2 === 0 ? -24 : 26, ph: i / 8 });
  }
  // Direction arrows below wire
  const arrE = arrow(currPanel, -250, 104, 250, 104, { color: '#38BDF8', width: 5 });
  T(currPanel, 0, 94, 'ACTUAL DELOCALISED ELECTRONS (− → +)', { size: 16.5, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  const arrC = arrow(currPanel, 250, 152, -250, 152, { color: '#FFE45C', width: 5 });
  T(currPanel, 0, 184, 'CONVENTIONAL CURRENT (+ → −  historical rule)', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // 2. CURRENT IS NEVER USED UP + Ammeter/Voltmeter ('neverused')
  const loopPanel = G(d.fg);
  E('rect', { x: -358, y: -222, width: 716, height: 444, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.accent, 'stroke-width': 4 }, loopPanel);
  T(loopPanel, 0, -176, 'SERIES LOOP & METER PLACEMENT', { size: 22, weight: 800, anchor: 'middle', fill: '#2DD4BF' });

  const loopWire = wire(loopPanel, [[-268, -104], [268, -104], [268, 72], [-268, 72], [-268, -104]], { spacing: 46, dot: 5.5, dotColor: '#FFE45C' });
  const bat1 = cellSym(loopPanel, { cells: 2 }); tr(bat1, 0, -104, 0.88);
  const amL = meterSym(loopPanel, 'A'); tr(amL, -268, -16, 0.86); amL.set('2.0 A');
  const amR = meterSym(loopPanel, 'A'); tr(amR, 268, -16, 0.86); amR.set('2.0 A');
  const lamp1 = bulbSym(loopPanel); tr(lamp1, 0, 72, 0.9); lamp1.set(0.9);
  // Voltmeter wired in PARALLEL across bulb (reading neatly below circle!)
  E('path', { d: 'M-90,72 L-90,152 L90,152 L90,72', fill: 'none', stroke: '#38BDF8', 'stroke-width': 4, 'stroke-dasharray': '7 5' }, loopPanel);
  E('circle', { cx: -90, cy: 72, r: 5, fill: '#38BDF8' }, loopPanel);
  E('circle', { cx: 90, cy: 72, r: 5, fill: '#38BDF8' }, loopPanel);
  const vm1 = meterSym(loopPanel, 'V'); tr(vm1, 0, 152, 0.82); vm1.set('');
  T(loopPanel, 0, 200, '6.0 V across lamp', { size: 16, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(loopPanel, -218, 142, 'AMMETER = SERIES', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(loopPanel, -218, 164, '(low resistance)', { size: 14, weight: 600, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(loopPanel, 218, 142, 'VOLTMETER = PARALLEL', { size: 15.5, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(loopPanel, 218, 164, '(high resistance)', { size: 14, weight: 600, anchor: 'middle', fill: '#CBD5E1', font: FB });
  const neverStamp = sci11Stamp(loopPanel, 'CURRENT IS NEVER USED UP!', '#22C55E');
  tr(neverStamp, 0, -16, 0.50);

  // 3. Voltage 1 V = 1 J/C, E = QV, e.m.f. vs p.d. ('volt')
  const voltPanel = G(d.fg);
  E('rect', { x: -358, y: -214, width: 716, height: 428, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.gold, 'stroke-width': 4 }, voltPanel);
  T(voltPanel, 0, -168, 'VOLTAGE = ENERGY PER UNIT CHARGE', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const vChip = chip(voltPanel, '1 V = 1 J / C     ·     E = Q × V     ·     V = E ÷ Q', { size: 21, fill: '#0F2433', stroke: SCI11.gold, sw: 3, color: '#FFFFFF' });
  tr(vChip, 0, -110);
  // Two-column compare: e.m.f. vs p.d.
  E('rect', { x: -332, y: -56, width: 316, height: 224, rx: 16, fill: 'rgba(14,116,144,0.28)', stroke: '#38BDF8', 'stroke-width': 3 }, voltPanel);
  T(voltPanel, -174, -18, 'e.m.f. (beyond 4PH1)', { size: 19, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(voltPanel, -174, 20, 'Energy transferred TO the\ncircuit per coulomb by a\nbattery or generator.', { size: 17.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });
  T(voltPanel, -174, 128, 'Loads up each coulomb\nwith joule parcels!', { size: 16, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  E('rect', { x: 16, y: -56, width: 316, height: 224, rx: 16, fill: 'rgba(20,83,45,0.34)', stroke: '#56D69B', 'stroke-width': 3 }, voltPanel);
  T(voltPanel, 174, -18, 'p.d. (COMPONENT OUTPUT)', { size: 19, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(voltPanel, 174, 20, 'Energy transferred FROM\nthe circuit per coulomb\nby a lamp or resistor.', { size: 17.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });
  T(voltPanel, 174, 128, 'Measured across component\nwith a parallel voltmeter!', { size: 16, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // 4. Worked Check ('calc')
  const calcSteps = sci11Steps(d.fg, 'WORKED EXAMPLE: Q = It  &  E = QV', [
    ['1. SI Time', '5 minutes × 60 = **300 s**  (NEVER leave as 5!)'],
    ['2. Charge Q', 'Q = I × t = 2 A × 300 s = **600 C**'],
    ['3. Voltage V', 'V = E ÷ Q = 3,600 J ÷ 600 C = **6 V**'],
    ['4. E = Q × V', '9 V battery pushing 40 C → **40 × 9 = 360 J**'],
  ], { w: 720, stroke: SCI11.sky });

  // 5. Static Electricity Friction Transfer ('static')
  const statPanel = G(d.fg);
  E('rect', { x: -358, y: -214, width: 716, height: 428, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.violet, 'stroke-width': 4 }, statPanel);
  T(statPanel, 0, -168, 'STATIC ELECTRICITY: ONLY ELECTRONS MOVE!', { size: 21, weight: 800, anchor: 'middle', fill: '#C4B5FD' });
  // Woollen cloth on left
  E('rect', { x: -318, y: -102, width: 220, height: 158, rx: 20, fill: '#92400E', stroke: '#FDE68A', 'stroke-width': 3 }, statPanel);
  T(statPanel, -208, -68, 'WOOLLEN CLOTH', { size: 17, weight: 800, anchor: 'middle', fill: '#FEF3C7' });
  T(statPanel, -208, -32, 'Loses e⁻ → + POSITIVE', { size: 16, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  [-266, -208, -150].forEach(px => {
    E('circle', { cx: px, cy: 14, r: 15, fill: '#EF4444', stroke: '#FECACA', 'stroke-width': 2 }, statPanel);
    T(statPanel, px, 20, '+', { size: 20, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  });
  // Polythene rod on right
  E('rect', { x: 98, y: -82, width: 220, height: 118, rx: 22, fill: '#334155', stroke: '#38BDF8', 'stroke-width': 3 }, statPanel);
  T(statPanel, 208, -48, 'POLYTHENE ROD', { size: 17, weight: 800, anchor: 'middle', fill: '#E0F2FE' });
  T(statPanel, 208, -16, 'Gains e⁻ → − NEGATIVE', { size: 16, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  [150, 208, 266].forEach(px => {
    E('circle', { cx: px, cy: 12, r: 12, fill: '#38BDF8', stroke: '#E0F2FE', 'stroke-width': 2 }, statPanel);
    T(statPanel, px, 16, 'e⁻', { size: 12, weight: 800, anchor: 'middle', fill: '#0C1826' });
  });
  // Animated jumping electrons from cloth -> rod
  const statArr = arrow(statPanel, -86, -24, 86, -24, { color: '#38BDF8', width: 5 });
  T(statPanel, 0, -44, 'e⁻ JUMP!', { size: 17, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  const jumpE = G(statPanel);
  E('circle', { r: 13, fill: '#38BDF8', stroke: '#FFFFFF', 'stroke-width': 2.5 }, jumpE);
  T(jumpE, 0, 5, 'e⁻', { size: 13, weight: 800, anchor: 'middle', fill: '#0C1826' });
  // Bottom rule strip
  const rule1 = chip(statPanel, 'PROTONS STAY LOCKED IN NUCLEI!', { size: 18, fill: '#991B1B', stroke: '#FF6B6B', sw: 2.5, color: '#FFFFFF' });
  tr(rule1, 0, 102);
  T(statPanel, 0, 166, 'Like charges REPEL (+ ↔ +, − ↔ −)   ·   Unlike charges ATTRACT (+ → ← −)', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  // 6. Electric Fields & Induction ('fields')
  const fieldPanel = G(d.fg);
  E('rect', { x: -358, y: -214, width: 716, height: 428, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.sky, 'stroke-width': 4 }, fieldPanel);
  T(fieldPanel, 0, -168, 'ELECTRIC FIELDS & INDUCTION', { size: 22, weight: 800, anchor: 'middle', fill: '#38BDF8' });

  // Left: Uniform Parallel-Plate Electric Field (+ to -)
  E('rect', { x: -332, y: -132, width: 316, height: 312, rx: 16, fill: 'rgba(255,255,255,0.04)', stroke: '#38BDF8', 'stroke-width': 2.5 }, fieldPanel);
  T(fieldPanel, -174, -96, 'FIELD LINES (beyond 4PH1)', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: -302, y: -62, width: 22, height: 164, rx: 4, fill: '#EF4444' }, fieldPanel);
  T(fieldPanel, -291, -70, '+', { size: 22, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  E('rect', { x: -68, y: -62, width: 22, height: 164, rx: 4, fill: '#38BDF8' }, fieldPanel);
  T(fieldPanel, -57, -70, '−', { size: 22, weight: 800, anchor: 'middle', fill: '#BAE6FD' });
  const fieldArrs = [-34, 2, 38, 74].map(fy => arrow(fieldPanel, -276, fy, -74, fy, { color: '#FFE45C', width: 3.5 }));
  T(fieldPanel, -174, 134, 'Lines point + to −', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(fieldPanel, -174, 158, 'Closer lines = stronger field!', { size: 15, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // Right: Induction attracting neutral paper
  E('rect', { x: 16, y: -132, width: 316, height: 312, rx: 16, fill: 'rgba(255,255,255,0.04)', stroke: '#56D69B', 'stroke-width': 2.5 }, fieldPanel);
  T(fieldPanel, 174, -96, 'INDUCTION (NEUTRAL PAPER)', { size: 17, weight: 800, anchor: 'middle', fill: '#56D69B' });
  // Negative rod at top
  E('rect', { x: 64, y: -66, width: 220, height: 36, rx: 14, fill: '#334155', stroke: '#38BDF8', 'stroke-width': 2.5 }, fieldPanel);
  T(fieldPanel, 174, -41, '−   −   −   −   −   −', { size: 18, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  // Neutral paper below with induced + top, - bottom
  const paper = G(fieldPanel);
  E('rect', { x: -64, y: -32, width: 128, height: 64, rx: 10, fill: '#FEF3C7', stroke: '#F59E0B', 'stroke-width': 3 }, paper);
  T(paper, 0, -8, '+   +   +', { size: 18, weight: 800, anchor: 'middle', fill: '#DC2626' });
  T(paper, 0, 20, '−   −   −', { size: 18, weight: 800, anchor: 'middle', fill: '#0284C7' });
  tr(paper, 174, 54);
  T(fieldPanel, 174, 134, 'e⁻ pushed down: top is +!', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(fieldPanel, 174, 158, 'Net force = ATTRACTION!', { size: 15, weight: 700, anchor: 'middle', fill: '#56D69B', font: FB });

  // 7. Static Uses (Spray Painting) vs Dangers (Refuelling Earthing) ('uses')
  const usePanel = G(d.fg);
  E('rect', { x: -358, y: -214, width: 716, height: 428, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.emerald, 'stroke-width': 4 }, usePanel);
  T(usePanel, 0, -168, 'STATIC ELECTRICITY: USES vs DANGERS', { size: 22, weight: 800, anchor: 'middle', fill: '#56D69B' });

  // Left: Electrostatic Spray Painting
  E('rect', { x: -332, y: -130, width: 318, height: 310, rx: 16, fill: 'rgba(20,83,45,0.34)', stroke: '#56D69B', 'stroke-width': 3 }, usePanel);
  T(usePanel, -173, -96, '✓ SPRAY PAINTING', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B' });
  // Nozzle spraying + droplets onto - metal frame
  E('rect', { x: -312, y: -44, width: 52, height: 24, rx: 5, fill: '#94A3B8' }, usePanel);
  E('rect', { x: -78, y: -64, width: 42, height: 84, rx: 8, fill: '#475569', stroke: '#38BDF8', 'stroke-width': 3 }, usePanel);
  T(usePanel, -57, -14, '−', { size: 26, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  const sprayDrops = [];
  for (let i = 0; i < 6; i++) {
    const dg = G(usePanel);
    E('circle', { r: 8, fill: '#FBBF24' }, dg);
    T(dg, 0, 4, '+', { size: 12, weight: 800, anchor: 'middle', fill: '#0C1826' });
    sprayDrops.push({ el: dg, spread: (i - 2.5) * 18, ph: i / 6 });
  }
  T(usePanel, -173, 56, '• Like (+) droplets REPEL\n  into fine, even mist\n• Attracted to (−) frame\n  (less waste, wraps round!)', { size: 15, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });
  T(usePanel, -173, 162, '+ Inkjet · Photocopier · Smoke', { size: 14, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Right: Refuelling Danger & Earthing
  E('rect', { x: 14, y: -130, width: 318, height: 310, rx: 16, fill: 'rgba(127,29,29,0.36)', stroke: '#EF4444', 'stroke-width': 3 }, usePanel);
  T(usePanel, 173, -96, '⚠ REFUELLING SPARKS', { size: 18, weight: 800, anchor: 'middle', fill: '#FF6B6B' });
  // Tanker truck & earth wire to ground symbol
  E('rect', { x: 46, y: -58, width: 154, height: 54, rx: 14, fill: '#64748B', stroke: '#E2E8F0', 'stroke-width': 2.5 }, usePanel);
  T(usePanel, 123, -24, 'FUEL TANKER', { size: 15, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  E('path', { d: 'M200,-28 L272,-28 L272,22', fill: 'none', stroke: '#22C55E', 'stroke-width': 4.5, 'stroke-linecap': 'round' }, usePanel);
  // Earth ground bars
  E('line', { x1: 252, y1: 22, x2: 292, y2: 22, stroke: '#22C55E', 'stroke-width': 4 }, usePanel);
  E('line', { x1: 259, y1: 30, x2: 285, y2: 30, stroke: '#22C55E', 'stroke-width': 3.5 }, usePanel);
  E('line', { x1: 266, y1: 38, x2: 278, y2: 38, stroke: '#22C55E', 'stroke-width': 3 }, usePanel);
  T(usePanel, 272, -40, 'EARTH', { size: 14, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(usePanel, 173, 68, '• Flowing fuel friction\n  builds static charge\n• Spark ignites fuel vapour!\n• FIX: EARTHING WIRE!', { size: 15.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });

  d.shot(0, { set: 'stage', cast: { joule: { x: 205, y: 465, s: 0.98, mood: 'happy' } } })
    .shot(at('neverused') - 0.05, { set: 'stage', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'deadpan' } } })
    .shot(at('volt') - 0.05, { set: 'stage', cast: { joule: { x: 205, y: 465, s: 0.98, mood: 'smug' } } })
    .shot(at('calc') - 0.05, { conf: 'rohan', cast: { rohan: { x: 240, y: 455, s: 1.0, mood: 'happy' } } })
    .shot(at('static') - 0.05, { conf: 'mole', cast: { mole: { x: 240, y: 440, s: 1.0, mood: 'annoyed' } } })
    .shot(at('fields') - 0.05, { set: 'room', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('uses') - 0.05, { set: 'stage', cast: { joule: { x: 205, y: 465, s: 0.98, mood: 'happy' } } });

  d.pop(currPanel, at('curr') + 0.05, end('curr') + 0.2, 780, 380);
  d.pop(loopPanel, at('neverused') + 0.05, end('neverused') + 0.2, 780, 380);
  d.pop(voltPanel, at('volt') + 0.05, end('volt') + 0.2, 780, 378);
  d.pop(calcSteps, at('calc') + 0.05, end('calc') + 0.2, 785, 378);
  d.pop(statPanel, at('static') + 0.05, end('static') + 0.2, 785, 378);
  d.pop(fieldPanel, at('fields') + 0.05, end('fields') + 0.2, 780, 378);
  d.pop(usePanel, at('uses') + 0.05, end('uses') + 0.3, 780, 378);

  return t => {
    d.upd(t);
    if (t >= at('curr') && t <= end('curr') + 0.3) {
      eDots.forEach(ed => {
        const p = ((t * 0.22 + ed.ph) % 1);
        tr(ed.el, lerp(-262, 262, p), ed.y + Math.sin(t * 5 + ed.ph * 9) * 3);
      });
      arrE.set(P(t, mid('curr', 0.35), 0.6, easeOut));
      arrC.set(P(t, mid('curr', 0.65), 0.6, easeOut));
    }
    if (t >= at('neverused') && t <= end('neverused') + 0.3) {
      loopWire.upd(t, 75);
      neverStamp.set(P(t, at('neverused') + 0.25, 0.38, linear));
    }
    if (t >= at('calc') && t <= end('calc') + 0.3) {
      const f = clamp((t - at('calc')) / Math.max(1, end('calc') - at('calc')));
      calcSteps.step(1 + f * 3.8);
    }
    if (t >= at('static') && t <= end('static') + 0.3) {
      statArr.set(P(t, mid('static', 0.2), 0.5, easeOut));
      const jp = (t * 0.75) % 1;
      tr(jumpE, lerp(-92, 92, ease(jp)), -24 - Math.sin(jp * Math.PI) * 38);
    }
    if (t >= at('fields') && t <= end('fields') + 0.3) {
      fieldArrs.forEach((a, i) => a.set(P(t, at('fields') + 0.2 + i * 0.12, 0.45, easeOut)));
      const lift = P(t, mid('fields', 0.45), 0.8, easeOut);
      tr(paper, 174, lerp(62, 14, lift));
    }
    if (t >= at('uses') && t <= end('uses') + 0.35) {
      sprayDrops.forEach(sd => {
        const p = (t * 0.55 + sd.ph) % 1;
        tr(sd.el, lerp(-252, -88, p), -32 + sd.spread * Math.sin(p * Math.PI * 0.7));
      });
    }
  };
});
