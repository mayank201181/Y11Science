/* Scene 4: Specific heat capacity ΔQ = m c ΔT, kettle worked calculation (ΔT = 100 - 20 = 80 °C),
   SHOWPIECE Specific Heat Capacity Insulated Block Heater (E = I V t + lagging + heat-loss warning),
   animated heating curve with constant-T plateaus, latent heat extension, and evaporative cooling. */
scene('shc', S => {
  const { at, end, mid } = S;
  const d = sci11Director(S);

  d.add('room', sci11Room(d.bg));
  d.add('stage', sci11StageBg(d.bg));
  d.who('rohan'); d.who('dr_patel'); d.who('cell'); d.who('mole'); d.who('joule');

  // 1. SHC Definition + Water vs Sand Compare
  const gDef = G(d.fg);
  E('rect', { x: -355, y: -220, width: 710, height: 440, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.gold, 'stroke-width': 4 }, gDef);
  T(gDef, 0, -174, 'SPECIFIC HEAT CAPACITY (c) — ΔQ = m c ΔT', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const eqQ = chip(gDef, 'ΔQ  =  m × c × ΔT', { size: 34, w: 380, h: 66, fill: '#451A03', stroke: '#F5B731', sw: 3.5, color: '#FFE45C' });
  tr(eqQ, 0, -110);
  T(gDef, 0, -52, 'Energy to raise **1 kg** by **1 °C (or 1 K)**   ·   **J/(kg °C)** = **J/(kg K)**', { size: 19, weight: 700, anchor: 'middle', fill: '#E2E8F0', boldFill: '#56D69B', font: FB });
  // Water vs Sand boxes
  E('rect', { x: -325, y: -22, width: 305, height: 195, rx: 16, fill: 'rgba(56,189,248,0.12)', stroke: '#38BDF8', 'stroke-width': 3 }, gDef);
  T(gDef, -172, 12, 'WATER (HIGH c)', { size: 21, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(gDef, -172, 48, 'c = **4,200 J/(kg K)**', { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });
  T(gDef, -172, 90, 'Absorbs huge heat with\nsmall ΔT → engine coolant\n& mild coastal climates!', { size: 17.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB, lh: 24 });

  E('rect', { x: 20, y: -22, width: 305, height: 195, rx: 16, fill: 'rgba(251,146,60,0.12)', stroke: '#FB923C', 'stroke-width': 3 }, gDef);
  T(gDef, 172, 12, 'SAND (LOW c)', { size: 21, weight: 800, anchor: 'middle', fill: '#FB923C' });
  T(gDef, 172, 48, 'c ≈ **800 J/(kg K)**', { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });
  T(gDef, 172, 90, 'Same energy input gives\n~5× larger ΔT → beach\nsand scorches fast!', { size: 17.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB, lh: 24 });

  // 2. Kettle Worked Calculation
  const sKettle = sci11Steps(d.fg, 'WORKED EXAMPLE: KETTLE WATER (SUBTRACT FIRST!)', [
    ['GIVEN', 'm = **0.25 kg**, c = **4,200 J/(kg K)**, 20 → 100 °C'],
    ['ΔT FIRST', '**ΔT = 100 − 20 = 80 °C**  (NEVER plug 100!)'],
    ['SUBST', 'ΔQ = 0.25 × 4,200 × 80'],
    ['ANSWER', '**ΔQ = 84,000 J**  (**84 kJ**)'],
  ], { w: 730, stroke: SCI11.sky });

  // 3. SHOWPIECE: Specific Heat Capacity Insulated Block Heater Practical
  const gBlock = G(d.fg);
  E('rect', { x: -360, y: -230, width: 720, height: 460, rx: 22, fill: 'rgba(12,24,38,0.97)', stroke: SCI11.accent, 'stroke-width': 4 }, gBlock);
  T(gBlock, 0, -186, 'SHC PRACTICAL — INSULATED METAL BLOCK HEATER', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Lagging insulation jacket around metal block (left side)
  E('rect', { x: -292, y: -44, width: 236, height: 174, rx: 20, fill: '#92400E', stroke: '#F5B731', 'stroke-width': 3.5, 'stroke-dasharray': '10 5' }, gBlock);
  T(gBlock, -174, 152, 'Lagging insulation (cuts heat loss)', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FDE68A', font: FB });
  // Metal block inside lagging
  E('rect', { x: -266, y: -22, width: 184, height: 132, rx: 10, fill: linGrad('#94A3B8', '#475569', true), stroke: '#E2E8F0', 'stroke-width': 3 }, gBlock);
  T(gBlock, -174, 96, 'METAL BLOCK (mass m)', { size: 14, weight: 800, anchor: 'middle', fill: '#0F172A' });
  // Immersion heater in left hole
  E('rect', { x: -224, y: -68, width: 22, height: 112, rx: 6, fill: '#EF4444', stroke: '#FCA5A5', 'stroke-width': 2.5 }, gBlock);
  const heatGlow = E('ellipse', { cx: -213, cy: 10, rx: 32, ry: 48, fill: glow('#FF8A3D') }, gBlock);
  // Thermometer in right hole (bulb cleanly above bottom label)
  const thBlk = thermometer(gBlock, 128, '#FB7185');
  tr(thBlk, -124, 34);
  // Electrical circuit wires + Ammeter & Voltmeter above heater
  const wPow = wire(gBlock, [[-220, -68], [-220, -130], [-74, -130], [-74, -68]], { color: '#FFE45C', dotColor: '#38BDF8', spacing: 36 });
  const mA = meterSym(gBlock, 'A'); tr(mA, -182, -130, 0.72); mA.set('I');
  const mV = meterSym(gBlock, 'V'); tr(mV, -110, -130, 0.72); mV.set('V');
  // Escaping heat-loss waves
  const leakW = heatWaves(gBlock, { n: 2, h: 42, spacing: 26, color: '#FF6B6B' });
  tr(leakW, -326, 34);
  T(gBlock, -326, -32, 'Heat\nloss', { size: 14, weight: 800, anchor: 'middle', fill: '#FCA5A5', lh: 16 });
  // Right formulas panel
  E('rect', { x: 18, y: -130, width: 318, height: 280, rx: 16, fill: 'rgba(15,23,42,0.92)', stroke: '#2DD4BF', 'stroke-width': 3 }, gBlock);
  T(gBlock, 177, -92, 'ELECTRICAL INPUT', { size: 20, weight: 800, anchor: 'middle', fill: '#2DD4BF' });
  T(gBlock, 177, -50, 'E  =  I × V × t  =  P × t', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(gBlock, 177, -4, 'c  =  I V t  ÷  (m ΔT)', { size: 22, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(gBlock, 177, 46, 'Some heat leaks out →\nmeasured **ΔT** is smaller\n→ experimental **c** comes\nout slightly **TOO HIGH**!', { size: 17.5, weight: 700, anchor: 'middle', fill: '#FCA5A5', boldFill: '#FFE45C', font: FB, lh: 24 });

  // 4. Animated Heating Curve with Flat Plateaus
  const gCurve = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.violet, 'stroke-width': 4 }, gCurve);
  T(gCurve, 0, -180, 'HEATING CURVE — FLAT PLATEAUS = CONSTANT T!', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Axes
  E('line', { x1: -280, y1: -128, x2: -280, y2: 112, stroke: '#CBD5E1', 'stroke-width': 3.5 }, gCurve);
  E('line', { x1: -280, y1: 112, x2: 310, y2: 112, stroke: '#CBD5E1', 'stroke-width': 3.5 }, gCurve);
  T(gCurve, -296, -118, 'T', { size: 22, weight: 800, anchor: 'end', fill: '#FFE45C' });
  T(gCurve, 310, 140, 'Time (steady heating)', { size: 18, weight: 800, anchor: 'end', fill: '#CBD5E1' });
  // Curve polyline
  const hPts = [[-280, 92], [-205, 36], [-85, 36], [10, -48], [165, -48], [268, -108]];
  const hPathD = 'M' + hPts.map(p => p.join(',')).join(' L');
  const hLine = E('path', { d: hPathD, fill: 'none', stroke: '#FFE45C', 'stroke-width': 5.5, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', pathLength: 1, 'stroke-dasharray': '1 1' }, gCurve);
  // Plateau highlights
  E('line', { x1: -280, y1: 36, x2: -205, y2: 36, stroke: '#56D69B', 'stroke-width': 2, 'stroke-dasharray': '4 4' }, gCurve);
  T(gCurve, -290, 42, 'm.p.', { size: 16, weight: 800, anchor: 'end', fill: '#56D69B' });
  E('line', { x1: -280, y1: -48, x2: 10, y2: -48, stroke: '#FB7185', 'stroke-width': 2, 'stroke-dasharray': '4 4' }, gCurve);
  T(gCurve, -290, -42, 'b.p.', { size: 16, weight: 800, anchor: 'end', fill: '#FB7185' });
  T(gCurve, -145, 20, 'MELTING (PE ↑)', { size: 17, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(gCurve, 88, -64, 'BOILING (PE ↑)', { size: 17, weight: 800, anchor: 'middle', fill: '#FB7185' });
  T(gCurve, -236, 86, 'solid', { size: 16, weight: 700, anchor: 'middle', fill: '#94A3B8', font: FB });
  T(gCurve, -2, 16, 'liquid', { size: 16, weight: 700, anchor: 'middle', fill: '#94A3B8', font: FB });
  T(gCurve, 240, -116, 'gas', { size: 16, weight: 700, anchor: 'middle', fill: '#94A3B8', font: FB });
  T(gCurve, 0, 178, 'Sloping = **KE ↑ (ΔQ = mcΔT)**   ·   Flat = **breaks bonds (PE ↑, T const)**!', { size: 19, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#56D69B', font: FB });

  // 5. Latent Heat Extension Card
  const cLatent = sci11Card(d.fg,
    '**EXTENSION — SPECIFIC LATENT HEAT (E = m L)**\nEnergy to change state of **1 kg** at constant temperature:\n• Water **fusion (L_f):** **3.34 × 10⁵ J/kg** (0.50 kg ice → **1.67 × 10⁵ J**)\n• Water **vaporisation (L_v):** **2.26 × 10⁶ J/kg** (~7× bigger — molecules fully separate!)',
    { w: 720, size: 23, tab: 'EXTENSION · E = mL', tabCol: '#6D28D9', stroke: SCI11.violet, boldFill: '#FFE45C' });

  // 6. Evaporative Cooling Beaker Animation
  const gEvap = G(d.fg);
  E('rect', { x: -355, y: -220, width: 710, height: 440, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.emerald, 'stroke-width': 4 }, gEvap);
  T(gEvap, 0, -174, 'EVAPORATION vs BOILING — WHY EVAPORATION COOLS!', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const evBk = beaker(gEvap, 220, 190, { level: 0.62, liquid: '#0284C7' });
  tr(evBk, -185, 36);
  // Escaping fast red-orange molecules rising from surface
  const escMols = [-240, -185, -130].map((x, i) => ({
    el: E('circle', { cx: x, cy: -14, r: 9, fill: '#FB7185', stroke: '#FFE45C', 'stroke-width': 2 }, gEvap),
    x, ph: i * 0.33
  }));
  // Slower cool blue molecules remaining inside
  [[-235, 58], [-190, 74], [-145, 52], [-210, 96], [-160, 92]].forEach(([x, y]) => {
    E('circle', { cx: x, cy: y, r: 8, fill: '#7DD3FC', stroke: '#E0F2FE', 'stroke-width': 1.5 }, gEvap);
  });
  T(gEvap, -185, -118, 'Fastest molecules ESCAPE!', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FB7185' });
  T(gEvap, 155, -72, '**Boiling vs Evaporation:**', { size: 21, weight: 800, anchor: 'middle', fill: '#56D69B', boldFill: '#56D69B' });
  T(gEvap, -25, -28, '• **Boiling:** bubbles through bulk\n   ONLY at fixed boiling point\n• **Evaporation:** **surface only**,\n   at **ANY temperature**\n• Fastest escape → lower\n   average KE left → **COOLS!**', { size: 18.5, weight: 700, fill: '#F8FAFC', boldFill: '#FFE45C', font: FB, lh: 27 });

  // 7. Five Factors Increasing Evaporation Card
  const cEvFast = sci11Card(d.fg,
    '**5 FACTORS THAT SPEED UP EVAPORATION:**\n1. **Higher temperature** (more molecules can escape)\n2. **Larger surface area** (more molecules at surface)\n3. **Draught / wind** (sweeps escaped vapour away → fewer return!)\n4. **Lower humidity** (drier air)   ·   5. **More volatile liquid**',
    { w: 720, size: 23, tab: 'FASTER EVAPORATION', tabCol: '#15803D', stroke: SCI11.emerald, boldFill: '#56D69B' });

  d.shot(0, { set: 'stage', cast: { joule: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('kettle') - 0.05, { set: 'stage', cast: { rohan: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('block') - 0.05, { set: 'room', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('curve') - 0.05, { set: 'stage', cast: { mole: { x: 205, y: 475, s: 0.96, mood: 'smug' } } })
    .shot(at('latent') - 0.05, { set: 'room', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('evap') - 0.05, { set: 'stage', cast: { cell: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('evapfast') - 0.05, { conf: 'cell', cast: { cell: { x: 245, y: 440, s: 1.0, mood: 'smug' } } });

  d.pop(gDef, at('def') + 0.05, end('def') + 0.2, 780, 385);
  d.pop(sKettle, at('kettle') + 0.05, end('kettle') + 0.2, 780, 385);
  d.pop(gBlock, at('block') + 0.05, end('block') + 0.2, 780, 385);
  d.pop(gCurve, at('curve') + 0.05, end('curve') + 0.2, 780, 385);
  d.pop(cLatent, at('latent') + 0.06, end('latent') + 0.2, 780, 380);
  d.pop(gEvap, at('evap') + 0.05, end('evap') + 0.2, 780, 385);
  d.pop(cEvFast, at('evapfast') + 0.06, end('evapfast') + 0.3, 785, 380);

  return t => {
    d.upd(t);
    if (t >= at('kettle') && t <= end('kettle') + 0.3) {
      const f = clamp((t - at('kettle')) / Math.max(0.1, end('kettle') - at('kettle')));
      sKettle.step(1 + f * 3.6);
    }
    if (t >= at('block') && t <= end('block') + 0.3) {
      wPow.upd(t, 45);
      leakW.upd(t);
      const warm = P(t, at('block') + 0.2, 3.2, easeOut);
      thBlk.set(0.2 + 0.72 * warm);
      op(heatGlow, 0.35 + 0.45 * wave(t, 1.0));
    }
    if (t >= at('curve') && t <= end('curve') + 0.3) {
      const p = P(t, at('curve') + 0.15, Math.max(1.5, (end('curve') - at('curve')) * 0.75), linear);
      attr(hLine, 'stroke-dashoffset', 1 - p);
    }
    if (t >= at('evap') && t <= end('evap') + 0.3) {
      escMols.forEach(m => {
        const p = (t * 0.55 + m.ph) % 1;
        attr(m.el, 'cy', lerp(-14, -104, p));
        op(m.el, Math.sin(p * Math.PI));
      });
    }
  };
});
