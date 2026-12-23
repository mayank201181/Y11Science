/* Scene 3: Series vs Parallel Circuits.
   SHOWPIECE Animated Series Circuit (6 Ω + 4 Ω across 20 V, same current everywhere, V splits 12 V + 8 V) ->
   Animated Parallel Circuit (6 Ω || 3 Ω across 12 V, same V across branches, I splits 2 A + 4 A = 6 A) ->
   FairPrice Checkout-Lane Analogy (Adding parallel branch DECREASES total R!) ->
   Domestic Parallel Wiring & Delivery-Van Intuition (one bulb blows, other stays lit!) ->
   Final Meter & Series-vs-Parallel Summary stamping CURRENT IS NEVER USED UP! */
scene('circuits', S => {
  const { at, end, mid } = S;
  const d = sci11Director(S);

  d.add('room', sci11Room(d.bg));
  d.add('stage', sci11StageBg(d.bg));
  d.who('rohan'); d.who('dr_patel'); d.who('joule'); d.who('cell');

  // 1 & 2. Animated SERIES Circuit Board ('ser_rule' & 'ser_calc')
  const serPanel = G(d.fg);
  E('rect', { x: -358, y: -224, width: 716, height: 448, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.sky, 'stroke-width': 4 }, serPanel);
  T(serPanel, 0, -180, 'SERIES CIRCUIT  (ONE SINGLE LOOP)', { size: 22, weight: 800, anchor: 'middle', fill: '#38BDF8' });

  // Series wire with animated current dots
  const serWire = wire(serPanel, [[-250, -92], [250, -92], [250, 24], [-250, 24], [-250, -92]], { spacing: 44, dot: 5.5, dotColor: '#FFE45C' });
  const serBat = cellSym(serPanel, { cells: 2, signs: false }); tr(serBat, 0, -92, 0.85);
  T(serPanel, -56, -110, '+', { size: 22, weight: 800, anchor: 'middle', fill: '#FF6B6B' });
  T(serPanel, 56, -110, '−', { size: 22, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  const serVLbl = T(serPanel, 0, -138, 'Supply: 20 V', { size: 17.5, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  const serA1 = meterSym(serPanel, 'A'); tr(serA1, -250, -34, 0.84); serA1.set('2 A');
  const serA2 = meterSym(serPanel, 'A'); tr(serA2, 250, -34, 0.84); serA2.set('2 A');
  const serR1 = resistorSym(serPanel); tr(serR1, -110, 24, 0.92);
  T(serPanel, -110, -6, 'R₁ = 6 Ω', { size: 16, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const serR2 = resistorSym(serPanel); tr(serR2, 110, 24, 0.92);
  T(serPanel, 110, -6, 'R₂ = 4 Ω', { size: 16, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Rule banner (ser_rule) vs Worked calculation strip (ser_calc)
  const serRuleBox = G(serPanel);
  E('rect', { x: -332, y: 94, width: 664, height: 110, rx: 14, fill: 'rgba(56,189,248,0.12)', stroke: '#38BDF8', 'stroke-width': 2.5 }, serRuleBox);
  T(serRuleBox, -310, 125, '1. Current SAME everywhere:   I = I₁ = I₂', { size: 18, weight: 800, fill: '#FFE45C' });
  T(serRuleBox, -310, 155, '2. Potential differences ADD:  V_total = V₁ + V₂', { size: 18, weight: 800, fill: '#FFFFFF' });
  T(serRuleBox, -310, 185, '3. Resistances ADD:  R_total = R₁ + R₂  (adding R lowers I!)', { size: 18, weight: 800, fill: '#56D69B' });

  const serCalcBox = G(serPanel);
  E('rect', { x: -332, y: 94, width: 664, height: 110, rx: 14, fill: 'rgba(20,83,45,0.45)', stroke: '#56D69B', 'stroke-width': 3 }, serCalcBox);
  T(serCalcBox, -310, 125, 'Step 1: R_T = 6 + 4 = 10 Ω   (NEVER divide 20 V by 6 Ω alone!)', { size: 17.5, weight: 800, fill: '#FFE45C' });
  T(serCalcBox, -310, 155, 'Step 2: I = 20 V ÷ 10 Ω = 2 A  (same through BOTH resistors)', { size: 17.5, weight: 800, fill: '#FFFFFF' });
  T(serCalcBox, -310, 185, 'Step 3: V₁ = 2 × 6 = 12 V  ·  V₂ = 2 × 4 = 8 V  (12 + 8 = 20 V ✓)', { size: 17.5, weight: 800, fill: '#56D69B' });
  // Voltmeter tags cleanly seated between resistors (y=24) and bottom card (y=94)
  const v1Tag = chip(serPanel, 'V₁ = 12 V', { size: 15.5, fill: '#0F2433', stroke: '#56D69B', sw: 2, color: '#56D69B' }); tr(v1Tag, -110, 64);
  const v2Tag = chip(serPanel, 'V₂ = 8 V', { size: 15.5, fill: '#0F2433', stroke: '#56D69B', sw: 2, color: '#56D69B' }); tr(v2Tag, 110, 64);

  // 3. Animated PARALLEL Circuit Board ('parrule' & 'parcalc')
  const parPanel = G(d.fg);
  E('rect', { x: -358, y: -226, width: 716, height: 452, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.emerald, 'stroke-width': 4 }, parPanel);
  T(parPanel, 0, -182, 'PARALLEL CIRCUIT  (SEPARATE BRANCHES)', { size: 22, weight: 800, anchor: 'middle', fill: '#56D69B' });

  // Main outer rails + two parallel horizontal branches
  const parMainTop = wire(parPanel, [[-260, -24], [-260, -108], [-54, -108]], { spacing: 42, dot: 5.5, dotColor: '#FFE45C' });
  const parMainBot = wire(parPanel, [[54, -108], [260, -108], [260, -24]], { spacing: 42, dot: 5.5, dotColor: '#FFE45C' });
  const parBr1 = wire(parPanel, [[-170, -108], [-170, -30], [170, -30], [170, -108]], { spacing: 44, dot: 5, dotColor: '#38BDF8' });
  const parBr2 = wire(parPanel, [[-170, -30], [-170, 52], [170, 52], [170, -30]], { spacing: 44, dot: 5, dotColor: '#A78BFA' });
  // Outer bottom return wire connecting both ends cleanly
  E('path', { d: 'M-260,-24 L-260,52 L-170,52 M260,-24 L260,52 L170,52', fill: 'none', stroke: '#F2F7FA', 'stroke-width': 4.5, 'stroke-linejoin': 'round' }, parPanel);
  const parBat = cellSym(parPanel, { cells: 2, signs: false }); tr(parBat, 0, -108, 0.84);
  T(parPanel, -56, -124, '+', { size: 22, weight: 800, anchor: 'middle', fill: '#FF6B6B' });
  T(parPanel, 56, -124, '−', { size: 22, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  op(parPanel, 0);
  T(parPanel, 0, -148, 'Supply: 12 V', { size: 17, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const pR1 = resistorSym(parPanel); tr(pR1, 0, -30, 0.88);
  T(parPanel, 0, -58, 'Branch 1: 6 Ω  (12 V across!)', { size: 14.5, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  const pR2 = resistorSym(parPanel); tr(pR2, 0, 52, 0.88);
  T(parPanel, 0, 24, 'Branch 2: 3 Ω  (12 V across!)', { size: 14.5, weight: 800, anchor: 'middle', fill: '#C4B5FD' });
  // Branch current chips cleanly placed left of resistors
  const i1Ch = chip(parPanel, 'I₁ = 2 A', { size: 14.5, fill: '#0F2433', stroke: '#38BDF8', sw: 2, color: '#38BDF8' }); tr(i1Ch, -118, -30);
  const i2Ch = chip(parPanel, 'I₂ = 4 A', { size: 14.5, fill: '#0F2433', stroke: '#A78BFA', sw: 2, color: '#C4B5FD' }); tr(i2Ch, -118, 52);
  const iTCh = chip(parPanel, 'I_T = 6 A', { size: 15.5, fill: '#14532D', stroke: '#56D69B', sw: 2.5, color: '#FFFFFF' }); tr(iTCh, -260, -24);

  const parRuleBox = G(parPanel);
  E('rect', { x: -332, y: 92, width: 664, height: 112, rx: 14, fill: 'rgba(20,83,45,0.34)', stroke: '#56D69B', 'stroke-width': 2.5 }, parRuleBox);
  T(parRuleBox, -310, 124, '1. p.d. SAME across every branch:  V = V₁ = V₂', { size: 18, weight: 800, fill: '#56D69B' });
  T(parRuleBox, -310, 154, '2. Branch currents ADD:  I_total = I₁ + I₂', { size: 18, weight: 800, fill: '#FFFFFF' });
  T(parRuleBox, -310, 184, '3. Combined R_T is ALWAYS LESS than smallest branch!', { size: 18, weight: 800, fill: '#FFE45C' });

  const parCalcBox = G(parPanel);
  E('rect', { x: -332, y: 92, width: 664, height: 112, rx: 14, fill: 'rgba(15,23,42,0.9)', stroke: SCI11.gold, 'stroke-width': 3 }, parCalcBox);
  T(parCalcBox, -310, 124, 'I₁ = 12 ÷ 6 = 2 A    ·    I₂ = 12 ÷ 3 = 4 A    →    I_total = 6 A', { size: 17.5, weight: 800, fill: '#FFE45C' });
  T(parCalcBox, -310, 154, 'Resistance check:  R_T = (6 × 3) ÷ (6 + 3) = 18 ÷ 9 = 2 Ω  (< 3 Ω!)', { size: 17, weight: 800, fill: '#56D69B' });
  T(parCalcBox, -310, 184, 'Total current check:  I = V ÷ R_T = 12 ÷ 2 = 6 A  ✓', { size: 17, weight: 800, fill: '#FFFFFF' });

  // 4. Checkout-Lane Parallel Drop Panel ('par_drop')
  const dropPanel = G(d.fg);
  E('rect', { x: -358, y: -214, width: 716, height: 428, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.gold, 'stroke-width': 4 }, dropPanel);
  T(dropPanel, 0, -168, 'WHY PARALLEL BRANCHES LOWER TOTAL RESISTANCE', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Checkout lanes graphic
  E('rect', { x: -324, y: -124, width: 296, height: 162, rx: 14, fill: 'rgba(239,68,68,0.14)', stroke: '#EF4444', 'stroke-width': 2.5 }, dropPanel);
  T(dropPanel, -176, -90, '1 CHECKOUT LANE', { size: 17, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  E('rect', { x: -292, y: -62, width: 232, height: 34, rx: 8, fill: '#334155', stroke: '#94A3B8', 'stroke-width': 2 }, dropPanel);
  T(dropPanel, -176, -39, 'Tight bottleneck → High R', { size: 15, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(dropPanel, -176, 14, 'Less current flows', { size: 16, weight: 800, anchor: 'middle', fill: '#FF6B6B' });

  E('rect', { x: 28, y: -124, width: 296, height: 162, rx: 14, fill: 'rgba(20,83,45,0.42)', stroke: '#56D69B', 'stroke-width': 3 }, dropPanel);
  T(dropPanel, 176, -90, '2 PARALLEL LANES', { size: 17, weight: 800, anchor: 'middle', fill: '#56D69B' });
  E('rect', { x: 60, y: -68, width: 232, height: 26, rx: 7, fill: '#1E293B', stroke: '#56D69B', 'stroke-width': 2 }, dropPanel);
  E('rect', { x: 60, y: -34, width: 232, height: 26, rx: 7, fill: '#1E293B', stroke: '#56D69B', 'stroke-width': 2 }, dropPanel);
  T(dropPanel, 176, 18, 'Extra path → LOWER R, MORE I!', { size: 15.5, weight: 800, anchor: 'middle', fill: '#56D69B' });

  const parEq = chip(dropPanel, '1/R_T = 1/R₁ + 1/R₂  or  R_T = R₁R₂ ÷ (R₁ + R₂)  (beyond 4PH1)', { size: 18, fill: '#0F2433', stroke: SCI11.gold, sw: 3, color: '#FFE45C' });
  tr(parEq, 0, 88);
  const dropStmp = chip(dropPanel, 'ADDING A PARALLEL BRANCH DECREASES TOTAL R!', { size: 18, fill: '#14532D', stroke: '#56D69B', sw: 3, color: '#FFFFFF' });
  tr(dropStmp, 0, 156);

  // 5. Domestic Parallel Wiring ('vans')
  const homePanel = G(d.fg);
  E('rect', { x: -358, y: -214, width: 716, height: 428, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.violet, 'stroke-width': 4 }, homePanel);
  T(homePanel, 0, -168, 'WHY HOMES ARE WIRED IN PARALLEL  (230 V)', { size: 20, weight: 800, anchor: 'middle', fill: '#C4B5FD' });
  // Two home branches across 230 V rail
  E('path', { d: 'M-250,-116 L-250,96 M250,-116 L250,96 M-250,-64 L250,-64 M-250,48 L250,48', fill: 'none', stroke: '#F2F7FA', 'stroke-width': 4.5 }, homePanel);
  T(homePanel, -296, -12, '230 V\nMains', { size: 16, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const hSw1 = switchSym(homePanel); tr(hSw1, -120, -64, 0.78); hSw1.set(1);
  const hBulb1 = bulbSym(homePanel); tr(hBulb1, 80, -64, 0.85);
  const blownX = cross(homePanel, 24, '#EF4444'); tr(blownX, 80, -64);
  T(homePanel, 80, -104, 'Lamp 1 blows (open!)', { size: 15, weight: 800, anchor: 'middle', fill: '#FF6B6B' });
  const hSw2 = switchSym(homePanel); tr(hSw2, -120, 48, 0.78); hSw2.set(1);
  const hBulb2 = bulbSym(homePanel); tr(hBulb2, 80, 48, 0.85); hBulb2.set(1);
  T(homePanel, 80, 10, 'Lamp 2 STAYS BRIGHT (full 230 V!)', { size: 15, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(homePanel, 0, 146, '• Every room gets full 230 V (delivery vans drop full load per branch!)\n• Independent switches  ·  One blown bulb NEVER kills the rest!', { size: 16.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });

  // 6. Final Meters & Never-Used-Up Lock ('meters')
  const metComp = sci11Compare(d.fg,
    { title: 'SERIES LOOP', col: '#38BDF8', body: '• **Same current** everywhere\n• Voltages split (**V₁ + V₂**)\n• **R_T = R₁ + R₂** (R goes UP)\n• Wire **AMMETER in SERIES**!' },
    { title: 'PARALLEL BRANCHES', col: '#56D69B', body: '• **Same voltage** per branch\n• Currents split (**I₁ + I₂**)\n• **1/R_T = 1/R₁ + 1/R₂** (R drops!)\n• Wire **VOLTMETER in PARALLEL**!' },
    { w: 724 }
  );
  const finalStamp = sci11Stamp(d.fg, 'CURRENT IS NEVER USED UP!', '#F5B731');

  d.shot(0, { set: 'stage', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('sercalc') - 0.05, { set: 'stage', cast: { rohan: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('parrule') - 0.05, { set: 'stage', cast: { joule: { x: 205, y: 465, s: 0.98, mood: 'happy' } } })
    .shot(at('pardrop') - 0.05, { set: 'room', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'deadpan' } } })
    .shot(at('parcalc') - 0.05, { set: 'stage', cast: { joule: { x: 205, y: 465, s: 0.98, mood: 'smug' } } })
    .shot(at('vans') - 0.05, { conf: 'cell', cast: { cell: { x: 240, y: 440, s: 1.0, mood: 'happy' } } })
    .shot(at('meters') - 0.05, { set: 'stage', cast: { rohan: { x: 205, y: 495, s: 0.95, mood: 'smug' } } });

  d.pop(serPanel, at('serrule') + 0.05, end('sercalc') + 0.2, 780, 380);
  d.pop(dropPanel, at('pardrop') + 0.05, end('pardrop') + 0.2, 780, 380);
  d.pop(homePanel, at('vans') + 0.05, end('vans') + 0.2, 785, 378);
  d.pop(metComp, at('meters') + 0.05, end('meters') + 0.3, 780, 325);
  d.pop(finalStamp, mid('meters', 0.45), end('meters') + 0.3, 780, 560, 0.72);

  return t => {
    d.upd(t);
    if (t >= at('serrule') && t <= end('sercalc') + 0.3) {
      serWire.upd(t, 72);
      const isCalc = t >= at('sercalc') - 0.05;
      op(serRuleBox, isCalc ? 0 : 1);
      op(serCalcBox, isCalc ? 1 : 0);
      op(v1Tag, isCalc ? P(t, mid('sercalc', 0.55), 0.3, pop) : 0);
      op(v2Tag, isCalc ? P(t, mid('sercalc', 0.70), 0.3, pop) : 0);
    }
    const inPar1 = t >= at('parrule') - 0.02 && t <= end('parrule') + 0.35;
    const inPar2 = t >= at('parcalc') - 0.02 && t <= end('parcalc') + 0.35;
    if (inPar1 || inPar2) {
      if (inPar1) sci11Out(parPanel, t, at('parrule') + 0.05, end('parrule') + 0.2, 780, 380);
      else sci11Out(parPanel, t, at('parcalc') + 0.05, end('parcalc') + 0.2, 780, 380);
      parMainTop.upd(t, 110);
      parMainBot.upd(t, 110);
      parBr1.upd(t, 45);
      parBr2.upd(t, 88);
      op(parRuleBox, inPar2 ? 0 : 1);
      op(parCalcBox, inPar2 ? 1 : 0);
      op(i1Ch, inPar2 ? 1 : 0.3);
      op(i2Ch, inPar2 ? 1 : 0.3);
      op(iTCh, inPar2 ? 1 : 0.3);
    } else {
      op(parPanel, 0);
    }
    if (t >= at('pardrop') && t <= end('pardrop') + 0.3) {
      op(dropStmp, P(t, mid('pardrop', 0.45), 0.35, pop));
    }
    if (t >= at('vans') && t <= end('vans') + 0.3) {
      const blown = t >= mid('vans', 0.52);
      hBulb1.set(blown ? 0 : 1);
      op(blownX, blown ? P(t, mid('vans', 0.52), 0.3, pop) : 0);
    }
    if (t >= mid('meters', 0.42)) {
      finalStamp.set(P(t, mid('meters', 0.45), 0.35, linear));
    }
  };
});
