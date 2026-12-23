/* Scene 5: Electroplating, copper purification & hydrogen-oxygen fuel cells.
   SHOWPIECE 5A: Silver-Plating a Steel Spoon (Ag anode dissolves, Ag+ crosses, steel spoon cathode gleams silver!).
   SHOWPIECE 5B: Copper Purification Cell (impure Cu anode dissolves, pure Cu cathode grows, Anode Sludge Ag/Au/Pt drops).
   Plus Hydrogen-Oxygen Fuel Cell animated diagram (Cambridge 0620 stretch), Fuel Cell equations, and Pros vs Cons compare. */
scene('apps', S => {
  const { at, end, mid } = S;
  const d = sci11Director(S);

  d.add('room', sci11Room(d.bg));
  d.add('stage', sci11StageBg(d.bg));
  d.who('rohan'); d.who('dr_patel'); d.who('mole'); d.who('joule'); d.who('cell');

  // 1. Electroplating 3-Part Setup Rule ('plate')
  const cPlate = sci11Card(d.fg,
    '**ELECTROPLATING:** deposit a thin metal coating to improve appearance, stop corrosion, or cut cost.\n• **Object to plate** = **CATHODE (−)**  (ALWAYS specify cathode!)\n• **Plating metal** = **ANODE (+)** (active electrode)\n• **Electrolyte** = **salt solution** of the plating metal',
    { w: 710, size: 23.5, tab: 'ELECTROPLATING (BEYOND 4CH1)', tabCol: '#0F766E', stroke: SCI11.accent, boldFill: '#FFE45C' });

  // 2. SHOWPIECE 5A: Animated Silver-Plating a Steel Spoon ('spoon')
  const spnG = G(d.fg);
  E('rect', { x: -358, y: -240, width: 716, height: 480, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.gold, 'stroke-width': 4 }, spnG);
  T(spnG, 0, -200, 'ELECTROPLATING — SILVER-PLATING A STEEL SPOON', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const sWire = wire(spnG, [[-142, -74], [-142, -148], [142, -148], [142, -74]], { color: '#CBD5E1', dotColor: '#FFE45C', spacing: 46 });
  const sBat = cellSym(spnG, { cells: 2 }); tr(sBat, 0, -148, 0.70);

  const sBk = beaker(spnG, 404, 186, { level: 0.78, liquid: '#38BDF8', opacity: 0.22, marks: false });
  tr(sBk, 0, 12);
  T(spnG, 0, 88, 'Electrolyte: AgNO₃(aq)', { size: 16, weight: 800, anchor: 'middle', fill: '#BAE6FD' });

  // Left: Pure Silver Rod Anode (+)
  const agAn = E('rect', { x: -158, y: -76, width: 32, height: 146, rx: 5, fill: '#E2E8F0', stroke: '#94A3B8', 'stroke-width': 2.5 }, spnG);
  T(spnG, -142, -46, '+', { size: 26, weight: 800, anchor: 'middle', fill: '#0F172A' });
  T(spnG, -264, -12, 'ANODE (+)\nSilver rod\nAg → Ag⁺+e⁻', { size: 15.5, weight: 800, anchor: 'middle', fill: '#38BDF8' });

  // Right: Steel Spoon Cathode (-) — handle + oval bowl gleaming silver!
  E('rect', { x: 136, y: -76, width: 12, height: 84, rx: 4, fill: '#64748B', stroke: '#CBD5E1', 'stroke-width': 2 }, spnG);
  const spoonBowl = E('ellipse', { cx: 142, cy: 36, rx: 24, ry: 36, fill: '#64748B', stroke: '#E2E8F0', 'stroke-width': 3 }, spnG);
  const spoonShine = E('ellipse', { cx: 142, cy: 36, rx: 22, ry: 34, fill: '#F8FAFC', opacity: 0 }, spnG);
  const sSpark = spark(spnG, 16, { color: '#FFE45C', seed: 3 }); tr(sSpark, 164, 14);
  T(spnG, 142, -52, '−', { size: 24, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(spnG, 264, -12, 'CATHODE (−)\nSteel spoon\nAg⁺+e⁻ → Ag', { size: 15.5, weight: 800, anchor: 'middle', fill: '#56D69B' });

  // Animated Ag+ ions crossing from silver anode to spoon cathode
  const agIons = [];
  for (let i = 0; i < 4; i++) {
    const g = G(spnG);
    E('circle', { r: 15, fill: '#E2E8F0', stroke: '#0F172A', 'stroke-width': 2 }, g);
    T(g, 0, 5, 'Ag⁺', { size: 12, weight: 800, anchor: 'middle', fill: '#0F172A' });
    agIons.push({ g, y: -28 + i * 26, ph: i * 0.25 });
  }

  const cWarn = chip(spnG, 'Swap to carbon anode? → O₂ bubbles, [Ag⁺] drops & plating STOPS!', { size: 16.5, fill: '#7F1D1D', stroke: '#EF4444', sw: 2.5, color: '#FFE45C' });
  tr(cWarn, 0, 148);
  T(spnG, 0, 200, 'Silver anode dissolves to keep [Ag⁺] constant in AgNO₃(aq)!', { size: 17, weight: 700, anchor: 'middle', fill: '#56D69B', font: FB });

  // 3. SHOWPIECE 5B: Copper Purification Cell + Anode Sludge ('purify')
  const purG = G(d.fg);
  E('rect', { x: -358, y: -240, width: 716, height: 480, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.accent, 'stroke-width': 4 }, purG);
  T(purG, 0, -200, 'COPPER PURIFICATION & SLUDGE (BEYOND 4CH1)', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const pWire = wire(purG, [[-142, -74], [-142, -148], [142, -148], [142, -74]], { color: '#CBD5E1', dotColor: '#FFE45C', spacing: 46 });
  const pBat = cellSym(purG, { cells: 2 }); tr(pBat, 0, -148, 0.70);

  const pBk = beaker(purG, 404, 186, { level: 0.78, liquid: '#0284C7', opacity: 0.50, marks: false });
  tr(pBk, 0, 12);

  // Left: Bumpy Impure Copper Anode (+)
  const impAn = E('rect', { x: -162, y: -76, width: 38, height: 140, rx: 5, fill: '#78350F', stroke: '#F59E0B', 'stroke-width': 2.5 }, purG);
  T(purG, -143, -44, '+', { size: 26, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(purG, -264, -12, 'ANODE (+)\nImpure Cu\n(dissolves)', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FDBA74' });

  // Anode sludge mound underneath impure anode + falling flecks
  const sludge = E('ellipse', { cx: -143, cy: 96, rx: 46, ry: 12, fill: '#44403C', stroke: '#A8A29E', 'stroke-width': 2 }, purG);
  const flecks = [];
  for (let i = 0; i < 4; i++) {
    flecks.push({ el: E('circle', { r: 4, fill: i % 2 ? '#FACC15' : '#E2E8F0' }, purG), x: -162 + i * 13, ph: i * 0.25 });
  }

  // Right: Pure Copper Cathode (-) growing thicker
  const pureCat = E('rect', { x: 130, y: -76, width: 22, height: 140, rx: 5, fill: '#D97706', stroke: '#FDE68A', 'stroke-width': 2.5 }, purG);
  T(purG, 141, -44, '−', { size: 26, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(purG, 264, -12, 'CATHODE (−)\nPure Cu\n(grows)', { size: 15.5, weight: 800, anchor: 'middle', fill: '#56D69B' });

  // Cu2+ ions crossing
  const purIons = [];
  for (let i = 0; i < 3; i++) {
    const g = G(purG);
    E('circle', { r: 15, fill: '#38BDF8', stroke: '#FFFFFF', 'stroke-width': 2 }, g);
    T(g, 0, 5, 'Cu²⁺', { size: 11, weight: 800, anchor: 'middle', fill: '#0F172A' });
    purIons.push({ g, y: -24 + i * 32, ph: i * 0.33 });
  }

  const slChip = chip(purG, 'ANODE SLUDGE: precious Ag, Au & Pt drop below anode!', { size: 17, fill: '#44403C', stroke: '#FACC15', sw: 2.5, color: '#FFE45C' });
  tr(slChip, 0, 148);
  T(purG, 0, 200, 'Anode: Cu → Cu²⁺ + 2e⁻  ·  Cathode: Cu²⁺ + 2e⁻ → Cu  ·  [Cu²⁺] constant!', { size: 16.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });

  // 4. Hydrogen-Oxygen Fuel Cell Animated Diagram ('fuel_intro')
  const fcG = G(d.fg);
  E('rect', { x: -358, y: -240, width: 716, height: 480, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.emerald, 'stroke-width': 4 }, fcG);
  T(fcG, 0, -200, 'HYDROGEN–OXYGEN FUEL CELL  (CAMBRIDGE 0620 STRETCH)', { size: 18.5, weight: 800, anchor: 'middle', fill: '#56D69B' });

  // External circuit with glowing lamp powered directly by fuel cell!
  const fcWire = wire(fcG, [[-152, -76], [-152, -148], [152, -148], [152, -76]], { color: '#CBD5E1', dotColor: '#FFE45C', spacing: 44 });
  const fcBulb = bulbSym(fcG); tr(fcBulb, 0, -148, 0.85);

  // Porous Anode (-), Central Electrolyte, Porous Cathode (+)
  E('rect', { x: -214, y: -76, width: 428, height: 186, rx: 14, fill: 'rgba(56,189,248,0.12)', stroke: '#38BDF8', 'stroke-width': 3 }, fcG);
  E('rect', { x: -194, y: -70, width: 84, height: 174, rx: 8, fill: '#475569', stroke: '#56D69B', 'stroke-width': 2.5, 'stroke-dasharray': '6 4' }, fcG);
  E('rect', { x: 110, y: -70, width: 84, height: 174, rx: 8, fill: '#475569', stroke: '#FB7185', 'stroke-width': 2.5, 'stroke-dasharray': '6 4' }, fcG);
  T(fcG, -152, -32, '−', { size: 30, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(fcG, -152, 18, 'Porous\nAnode', { size: 15, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(fcG, 152, -32, '+', { size: 30, weight: 800, anchor: 'middle', fill: '#FB7185' });
  T(fcG, 152, 18, 'Porous\nCathode', { size: 15, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(fcG, 0, 14, 'Electrolyte /\nMembrane', { size: 16.5, weight: 800, anchor: 'middle', fill: '#BAE6FD' });

  // Gas inlets & Water outlet
  const h2In = arrow(fcG, -326, 14, -224, 14, { color: '#56D69B', width: 7 });
  T(fcG, -276, -12, 'H₂ IN', { size: 21, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const o2In = arrow(fcG, 326, 14, 224, 14, { color: '#FF6B5C', width: 7 });
  T(fcG, 276, -12, 'O₂ IN', { size: 21, weight: 800, anchor: 'middle', fill: '#FF6B5C' });
  const h2oOut = arrow(fcG, 0, 114, 0, 174, { color: '#38BDF8', width: 7 });
  const h2oPill = chip(fcG, 'ONLY PRODUCT:  H₂O  (CLEAN WATER — NO BURNING!)', { size: 17.5, fill: '#14532D', stroke: '#56D69B', sw: 2.5, color: '#FFFFFF' });
  tr(h2oPill, 0, 202);

  // 5. Fuel Cell Equations & Polarity Flip ('fueleq')
  const feG = G(d.fg);
  E('rect', { x: -358, y: -232, width: 716, height: 464, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.gold, 'stroke-width': 4 }, feG);
  T(feG, 0, -188, 'FUEL CELL EQUATIONS — POLARITY FLIPS WHEN GENERATING!', { size: 18.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  E('rect', { x: -334, y: -146, width: 668, height: 102, rx: 14, fill: 'rgba(86,214,155,0.12)', stroke: '#56D69B', 'stroke-width': 2.5 }, feG);
  T(feG, -316, -110, 'NEGATIVE ANODE (−) · H₂ OXIDISED:', { size: 17.5, weight: 800, fill: '#56D69B' });
  T(feG, -316, -78, 'Acidic:  H₂ → 2H⁺ + 2e⁻', { size: 17.5, weight: 800, fill: '#FFFFFF' });
  T(feG, -10, -78, 'Alkaline:  H₂ + 2OH⁻ → 2H₂O + 2e⁻', { size: 17.5, weight: 800, fill: '#BAE6FD' });

  E('rect', { x: -334, y: -26, width: 668, height: 102, rx: 14, fill: 'rgba(251,113,133,0.12)', stroke: '#FB7185', 'stroke-width': 2.5 }, feG);
  T(feG, -316, 10, 'POSITIVE CATHODE (+) · O₂ REDUCED:', { size: 17.5, weight: 800, fill: '#FB7185' });
  T(feG, -316, 42, 'Acidic:  O₂ + 4H⁺ + 4e⁻ → 2H₂O', { size: 17, weight: 800, fill: '#FFFFFF' });
  T(feG, -10, 42, 'Alkaline:  O₂ + 2H₂O + 4e⁻ → 4OH⁻', { size: 17, weight: 800, fill: '#BAE6FD' });

  const fOv = chip(feG, 'OVERALL (EITHER ELECTROLYTE):   2H₂  +  O₂  →  2H₂O', { size: 21, fill: '#1E293B', stroke: '#FFE45C', sw: 3, color: '#FFE45C' });
  tr(fOv, 0, 134);
  T(feG, 0, 194, 'Note: Oxidation is STILL at anode & Reduction STILL at cathode (OIL RIG holds!)', { size: 16.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // 6. Fuel Cell Advantages vs Disadvantages ('fuelpro' + 'fuelcon')
  const fcCmp = sci11Compare(d.fg,
    { title: '✓  FUEL CELL ADVANTAGES', col: SCI11.good, body: '• Higher efficiency (~60% vs ~25% burning)\n• **Only product is water** (zero CO₂ at use)\n• **No moving parts** (quiet)\n• Continuous while H₂ & O₂ flow' },
    { title: '✗  FUEL CELL DISADVANTAGES', col: SCI11.bad, body: '• **H₂** is flammable & hard to store safely\n• H₂ often made from **fossil fuels**\n• Expensive **platinum catalysts**\n• Limited refuelling infrastructure' },
    { w: 726 });

  d.shot(0, { set: 'room', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('spoon') - 0.05, { set: 'stage', cast: { mole: { x: 205, y: 475, s: 0.96, mood: 'smug' } } })
    .shot(at('purify') - 0.05, { set: 'stage', cast: { rohan: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('fuelintro') - 0.05, { set: 'stage', cast: { cell: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('fueleq') - 0.05, { set: 'stage', cast: { joule: { x: 205, y: 475, s: 0.96, mood: 'smug' } } })
    .shot(at('fuelpro') - 0.05, { set: 'room', cast: { cell: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('fuelcon') - 0.05, { set: 'room', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } });

  d.pop(cPlate, at('plate') + 0.06, end('plate') + 0.2, 780, 365);
  d.pop(spnG, at('spoon') + 0.05, end('spoon') + 0.2, 780, 388);
  d.pop(purG, at('purify') + 0.05, end('purify') + 0.2, 780, 388);
  d.pop(fcG, at('fuelintro') + 0.05, end('fuelintro') + 0.2, 780, 388);
  d.pop(feG, at('fueleq') + 0.05, end('fueleq') + 0.2, 780, 385);
  d.pop(fcCmp, at('fuelpro') + 0.06, end('fuelcon') + 0.3, 780, 375);

  return t => {
    d.upd(t);
    if (t >= at('spoon') && t <= end('spoon') + 0.3) {
      sWire.upd(t, 72);
      const p = P(t, mid('spoon', 0.15), 2.5);
      attr(agAn, 'width', lerp(32, 18, p));
      attr(agAn, 'x', lerp(-158, -151, p));
      attr(spoonShine, 'opacity', lerp(0, 0.88, p));
      attr(spoonBowl, 'stroke', p > 0.4 ? '#FFFFFF' : '#E2E8F0');
      sSpark.upd(t);
      op(sSpark, clamp((p - 0.35) * 2));
      agIons.forEach(ion => {
        const u = (t * 0.4 + ion.ph) % 1;
        tr(ion.g, lerp(-112, 108, u), ion.y + Math.sin(t * 3 + ion.ph * 8) * 5);
      });
      op(cWarn, P(t, mid('spoon', 0.62), 0.3));
    }
    if (t >= at('purify') && t <= end('purify') + 0.3) {
      pWire.upd(t, 72);
      const p = P(t, mid('purify', 0.12), 2.6);
      attr(impAn, 'width', lerp(38, 22, p));
      attr(impAn, 'x', lerp(-162, -154, p));
      attr(pureCat, 'width', lerp(22, 36, p));
      attr(pureCat, 'x', lerp(130, 123, p));
      attr(sludge, 'rx', lerp(24, 48, p));
      flecks.forEach(f => {
        const u = (t * 0.55 + f.ph) % 1;
        attr(f.el, 'cx', f.x + Math.sin(t * 4 + f.ph * 10) * 3);
        attr(f.el, 'cy', lerp(56, 94, u));
      });
      purIons.forEach(ion => {
        const u = (t * 0.4 + ion.ph) % 1;
        tr(ion.g, lerp(-108, 112, u), ion.y + Math.sin(t * 3 + ion.ph * 8) * 5);
      });
    }
    if (t >= at('fuelintro') && t <= end('fuelintro') + 0.3) {
      fcWire.upd(t, 78);
      fcBulb.set(0.75 + 0.25 * wave(t, 1.4));
      h2In.set(P(t, at('fuelintro') + 0.15, 0.5));
      o2In.set(P(t, at('fuelintro') + 0.25, 0.5));
      h2oOut.set(P(t, mid('fuelintro', 0.45), 0.5));
    }
  };
});
