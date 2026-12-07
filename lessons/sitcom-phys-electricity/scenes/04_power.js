/* Scene 4: Electrical Power, Energy & Bills.
   SHOWPIECE Electricity Formula Hub (P=IV, P=I²R, P=V²/R + Q=It, E=QV, V=IR) ->
   Dual Worked Power Checks (3²×4 = 36 W; 12²÷8 = 18 W) ->
   Derivation Bridge E = QV + Q = It -> E = IVt = Pt ->
   Joules Worked Example (60 W × 3,600 s = 216,000 J) ->
   Digital Home kWh Meter (1 kWh = 3.6 MJ) -> Electricity Bill Checks ($0.30 & ~5 cents). */
scene('power', S => {
  const { at, end, mid } = S;
  const d = sci11Director(S);

  d.add('room', sci11Room(d.bg));
  d.add('stage', sci11StageBg(d.bg));
  d.who('rohan'); d.who('dr_patel'); d.who('joule'); d.who('mole');

  // 1. SHOWPIECE Electricity Formula Hub ('pform')
  const hubPanel = G(d.fg);
  E('rect', { x: -358, y: -222, width: 716, height: 444, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.gold, 'stroke-width': 4 }, hubPanel);
  T(hubPanel, 0, -176, 'ELECTRICAL POWER  &  THE FORMULA HUB', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Central glowing P = I × V hub
  const pHalo = E('circle', { cx: 0, cy: -34, r: 84, fill: glow('#F59E0B'), opacity: 0.6 }, hubPanel);
  E('circle', { cx: 0, cy: -34, r: 66, fill: ball('#F59E0B', '#B45309'), stroke: '#FFE45C', 'stroke-width': 4 }, hubPanel);
  T(hubPanel, 0, -40, 'P = I × V', { size: 24, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(hubPanel, 0, -10, '1 W = 1 J/s', { size: 15, weight: 800, anchor: 'middle', fill: '#FFF7C2', font: FB });

  // Left & Right branched power equations via V = IR
  const aLeft = arrow(hubPanel, -68, -34, -142, -34, { color: '#38BDF8', width: 4.5 });
  const aRight = arrow(hubPanel, 68, -34, 142, -34, { color: '#56D69B', width: 4.5 });
  const boxL = G(hubPanel); tr(boxL, -236, -34);
  E('rect', { x: -90, y: -48, width: 180, height: 96, rx: 14, fill: 'rgba(56,189,248,0.14)', stroke: '#38BDF8', 'stroke-width': 3 }, boxL);
  T(boxL, 0, -8, 'P = I² × R', { size: 23, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(boxL, 0, 24, 'No V needed!', { size: 15.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });

  const boxR = G(hubPanel); tr(boxR, 236, -34);
  E('rect', { x: -90, y: -48, width: 180, height: 96, rx: 14, fill: 'rgba(52,211,153,0.14)', stroke: '#56D69B', 'stroke-width': 3 }, boxR);
  T(boxR, 0, -8, 'P = V² ÷ R', { size: 23, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(boxR, 0, 24, 'No I needed!', { size: 15.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });

  // Bottom strip: complete 4-pill Electricity Formula Family
  T(hubPanel, 0, 74, 'THE 4 CORE ELECTRICITY LAWS (SUBSTITUTE V = IR ANYTIME):', { size: 15.5, weight: 800, anchor: 'middle', fill: '#94A3B8' });
  [
    [-246, 134, 'Q = I × t', '#38BDF8'],
    [-82, 134, 'E = Q × V', '#A78BFA'],
    [82, 134, 'V = I × R', '#56D69B'],
    [246, 134, 'P = I × V', '#F5B731'],
  ].forEach(([cx, cy, eq, col]) => {
    const ch = chip(hubPanel, eq, { size: 20, fill: '#0F2433', stroke: col, sw: 2.5, color: col, w: 148 });
    tr(ch, cx, cy);
  });

  // 2. Dual Worked Power Checks ('pcalc')
  const pCalcComp = sci11Compare(d.fg,
    { title: 'WHEN YOU KNOW I & R', col: '#38BDF8', body: 'Resistor **R = 4 Ω**, current **I = 3 A**\n\nUse **P = I² × R**:\nP = 3² × 4 = 9 × 4 = **36 W**!\n(Square I first — never 3 × 4!)' },
    { title: 'WHEN YOU KNOW V & R', col: '#56D69B', body: 'Battery **V = 12 V**, resistor **R = 8 Ω**\n\nUse **P = V² ÷ R**:\nP = 12² ÷ 8 = 144 ÷ 8 = **18 W**!\n(Check: I = 1.5 A; 1.5 × 12 = 18 W ✓)' },
    { w: 724 }
  );

  // 3. Derivation Bridge E = QV + Q = It -> E = IVt ('eform')
  const derivPanel = G(d.fg);
  E('rect', { x: -358, y: -210, width: 716, height: 420, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.accent, 'stroke-width': 4 }, derivPanel);
  T(derivPanel, 0, -162, 'DERIVING ELECTRICAL ENERGY: E = I × V × t', { size: 21, weight: 800, anchor: 'middle', fill: '#2DD4BF' });

  const cEq1 = chip(derivPanel, 'E = Q × V', { size: 26, fill: '#0F2433', stroke: '#A78BFA', sw: 3, color: '#C4B5FD', w: 220 }); tr(cEq1, -170, -76);
  T(derivPanel, 0, -68, '+', { size: 32, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const cEq2 = chip(derivPanel, 'Q = I × t', { size: 26, fill: '#0F2433', stroke: '#38BDF8', sw: 3, color: '#38BDF8', w: 220 }); tr(cEq2, 170, -76);
  const dArr = arrow(derivPanel, 0, -34, 0, 26, { color: '#FFE45C', width: 5 });
  const cRes = chip(derivPanel, 'E = I × V × t  =  P × t', { size: 28, fill: '#14532D', stroke: '#56D69B', sw: 3.5, color: '#FFFFFF', w: 460 }); tr(cRes, 0, 74);
  T(derivPanel, 0, 152, 'Units:  E in joules (J)  ·  P in watts (W)  ·  t in SECONDS (s)!', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  // 4. Joules Worked Example ('ecalc')
  const eCalcSteps = sci11Steps(d.fg, 'SI-SECONDS CHECK: 60 W LAMP FOR 1 HOUR', [
    ['Meaning', '60 W means **60 J transferred every second**'],
    ['Convert t', '1 hour = 60 × 60 = **3,600 seconds** (NEVER 1!)'],
    ['Calculate', 'E = P × t = 60 W × 3,600 s = **216,000 J** (216 kJ)'],
  ], { w: 724, stroke: SCI11.gold });

  // 5. Digital Home kWh Meter ('kwh')
  const kwhPanel = G(d.fg);
  E('rect', { x: -358, y: -214, width: 716, height: 428, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.violet, 'stroke-width': 4 }, kwhPanel);
  T(kwhPanel, 0, -168, 'THE KILOWATT-HOUR (kWh)  &  ELECTRICITY COST', { size: 20.5, weight: 800, anchor: 'middle', fill: '#C4B5FD' });
  // Stylized digital meter box
  E('rect', { x: -240, y: -128, width: 480, height: 122, rx: 16, fill: '#1E293B', stroke: '#94A3B8', 'stroke-width': 3.5 }, kwhPanel);
  E('rect', { x: -210, y: -102, width: 420, height: 68, rx: 8, fill: '#064E3B', stroke: '#34D399', 'stroke-width': 2.5 }, kwhPanel);
  T(kwhPanel, 0, -56, '1 kWh  =  3,600,000 J  (3.6 MJ)', { size: 24, weight: 800, anchor: 'middle', fill: '#A7F3D0' });
  T(kwhPanel, 0, 26, 'Energy transferred by a 1 kW appliance running for 1 hour\n(1,000 W × 3,600 s = 3,600,000 J)', { size: 17, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  const costChip = chip(kwhPanel, 'Cost  =  Power (kW)  ×  Time (h)  ×  Price per kWh', { size: 19, fill: '#0F2433', stroke: SCI11.gold, sw: 3, color: '#FFE45C' });
  tr(costChip, 0, 128);

  // 6. Worked Electricity Bills ('bill')
  const billSteps = sci11Steps(d.fg, 'ELECTRICITY BILL WORKED CHECKS', [
    ['500 W · 2 h', '0.5 kW × 2 h = **1 kWh** × $0.30 = **$0.30**'],
    ['2 kW · 5 min', '5 min = 5 ÷ 60 h → 2 × 5/60 = **1/6 kWh**'],
    ['Kettle Cost', '0.167 kWh × $0.28 = **$0.047 ≈ 5 cents!**'],
    ['Unit Rule', 'Always convert **W → kW** (÷1000) & **min → h** (÷60)!'],
  ], { w: 724, stroke: SCI11.emerald });

  d.shot(0, { set: 'stage', cast: { joule: { x: 205, y: 465, s: 0.98, mood: 'smug' } } })
    .shot(at('pcalc') - 0.05, { conf: 'rohan', cast: { rohan: { x: 240, y: 455, s: 1.0, mood: 'happy' } } })
    .shot(at('eform') - 0.05, { set: 'room', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('ecalc') - 0.05, { set: 'stage', cast: { joule: { x: 205, y: 465, s: 0.98, mood: 'happy' } } })
    .shot(at('kwh') - 0.05, { set: 'stage', cast: { mole: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('bill') - 0.05, { conf: 'rohan', cast: { rohan: { x: 240, y: 455, s: 1.0, mood: 'smug' } } });

  d.pop(hubPanel, at('pform') + 0.05, end('pform') + 0.2, 780, 380);
  d.pop(pCalcComp, at('pcalc') + 0.05, end('pcalc') + 0.2, 785, 375);
  d.pop(derivPanel, at('eform') + 0.05, end('eform') + 0.2, 780, 378);
  d.pop(eCalcSteps, at('ecalc') + 0.05, end('ecalc') + 0.2, 780, 375);
  d.pop(kwhPanel, at('kwh') + 0.05, end('kwh') + 0.2, 780, 378);
  d.pop(billSteps, at('bill') + 0.05, end('bill') + 0.3, 785, 378);

  return t => {
    d.upd(t);
    if (t >= at('pform') && t <= end('pform') + 0.3) {
      tr(pHalo, 0, -34, 0.9 + 0.12 * wave(t, 1.4));
      aLeft.set(P(t, mid('pform', 0.45), 0.5, easeOut));
      op(boxL, P(t, mid('pform', 0.5), 0.4, pop));
      aRight.set(P(t, mid('pform', 0.65), 0.5, easeOut));
      op(boxR, P(t, mid('pform', 0.7), 0.4, pop));
    }
    if (t >= at('eform') && t <= end('eform') + 0.3) {
      dArr.set(P(t, mid('eform', 0.38), 0.5, easeOut));
      op(cRes, P(t, mid('eform', 0.48), 0.4, pop));
    }
    if (t >= at('ecalc') && t <= end('ecalc') + 0.3) {
      const f = clamp((t - at('ecalc')) / Math.max(1, end('ecalc') - at('ecalc')));
      eCalcSteps.step(1 + f * 3.1);
    }
    if (t >= at('bill') && t <= end('bill') + 0.35) {
      const f = clamp((t - at('bill')) / Math.max(1, end('bill') - at('bill')));
      billSteps.step(1 + f * 3.8);
    }
  };
});
