/* Scene 2: Measuring rate & rate graphs.
   Rate formula -> Gas syringe vs Mass loss -> Animated Disappearing Cross (rate ∝ 1/t) -> Colorimeter ->
   SHOWPIECE: Gas-Volume vs Time Curve Explorer (3-stage slope + Mean Rate trap 72/100 vs 120 +
   Live Tangent Gradient Ruler Δy/Δx = 48/40 = 1.2 cm³/s + Powder vs Lump SAME 72 cm³ vs Halved Limiting 36 cm³) ->
   Equal-moles HCl check (25 cm³ 2.0 M vs 50 cm³ 1.0 M). */
scene('graphs', S => {
  const { at, end, mid } = S;
  const d = sci11Director(S);

  d.add('stage', sci11StageBg(d.bg));
  d.who('rohan'); d.who('dr_patel'); d.who('mole'); d.who('joule');

  // 1. Rate formula & 4 methods ('ratedef')
  const cRateDef = sci11Steps(d.fg, 'RATE OF REACTION = ΔQUANTITY ÷ TIME TAKEN', [
    ['GAS SYRINGE', 'Volume of gas vs time (continuous & objective)'],
    ['MASS LOSS', 'Balance reading drops as heavy gas (CO₂) escapes'],
    ['CROSS (1/t)', 'Sulfur cloud hides X — fast but subjective, 1 point'],
    ['COLORIMETER', 'Light absorbance tracks colour change continuously'],
  ], { w: 720, stroke: SCI11.accent });

  // 2. Gas syringe vs Mass loss apparatus ('gasmass')
  const appPanel = G(d.fg);
  E('rect', { x: -355, y: -220, width: 710, height: 440, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.sky, 'stroke-width': 4 }, appPanel);
  T(appPanel, 0, -176, 'GAS COLLECTION vs MASS LOSS (CaCO₃ + 2HCl → CO₂)', { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Left box: Gas Syringe
  E('rect', { x: -328, y: -144, width: 312, height: 278, rx: 16, fill: 'rgba(12,74,110,0.3)', stroke: '#38BDF8', 'stroke-width': 3 }, appPanel);
  T(appPanel, -172, -114, '1. GAS SYRINGE ✓', { size: 19, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  const fl1 = flask(appPanel, 0.72, { level: 0.42, liquid: '#38BDF8', opacity: 0.55 });
  tr(fl1, -245, 22);
  const bub1 = bubbles(appPanel, -276, -10, 62, 74, { n: 8, r: 4.5, color: '#BAE6FD', speed: 0.55, seed: 3 });
  // Delivery tube to syringe
  E('path', { d: 'M-245,-48 L-245,-72 L-168,-72', fill: 'none', stroke: '#CFE7F5', 'stroke-width': 5, 'stroke-linejoin': 'round' }, appPanel);
  // Syringe barrel
  E('rect', { x: -168, y: -90, width: 120, height: 36, rx: 6, fill: 'rgba(200,230,250,0.14)', stroke: '#CFE7F5', 'stroke-width': 3 }, appPanel);
  for (let i = 1; i <= 5; i++) E('line', { x1: -168 + i * 20, y1: -90, x2: -168 + i * 20, y2: -78, stroke: '#CFE7F5', 'stroke-width': 2 }, appPanel);
  const plunger = G(appPanel);
  E('rect', { x: -158, y: -86, width: 12, height: 28, rx: 2, fill: '#F5B731' }, plunger);
  E('line', { x1: -146, y1: -72, x2: -94, y2: -72, stroke: '#F5B731', 'stroke-width': 6 }, plunger);
  E('rect', { x: -96, y: -84, width: 8, height: 24, rx: 2, fill: '#F5B731' }, plunger);
  const syrRead = T(appPanel, -108, -22, '36 cm³', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(appPanel, -172, 114, 'Continuous · Objective · Works for H₂ too!', { size: 14, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  // Right box: Top-pan balance mass loss
  E('rect', { x: 16, y: -144, width: 312, height: 278, rx: 16, fill: 'rgba(20,83,45,0.26)', stroke: '#56D69B', 'stroke-width': 3 }, appPanel);
  T(appPanel, 172, -114, '2. MASS LOSS (BALANCE)', { size: 19, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const fl2 = flask(appPanel, 0.65, { level: 0.42, liquid: '#56D69B', opacity: 0.5 });
  tr(fl2, 172, -16);
  // Cotton wool plug + escaping CO2 bubbles
  E('ellipse', { cx: 172, cy: -78, rx: 12, ry: 7, fill: '#F8FAFC', stroke: '#94A3B8', 'stroke-width': 2 }, appPanel);
  const bub2 = bubbles(appPanel, 150, -112, 44, 34, { n: 5, r: 4, color: '#FFE45C', speed: 0.6, seed: 9 });
  // Balance base + LCD
  E('rect', { x: 96, y: 46, width: 152, height: 48, rx: 10, fill: '#334155', stroke: '#94A3B8', 'stroke-width': 3 }, appPanel);
  E('rect', { x: 118, y: 55, width: 108, height: 30, rx: 5, fill: '#0F172A', stroke: '#56D69B', 'stroke-width': 2 }, appPanel);
  const balRead = T(appPanel, 172, 77, '142.80 g', { size: 19, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });
  T(appPanel, 172, 114, 'CO₂ escapes → balance gets lighter', { size: 15.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  // Warning bar
  E('rect', { x: -328, y: 150, width: 656, height: 50, rx: 12, fill: 'rgba(127,29,29,0.65)', stroke: '#FF6B6B', 'stroke-width': 2.5 }, appPanel);
  T(appPanel, 0, 182, 'TRAP: Mass loss is NOT suitable for very light H₂ gas (change too tiny)!', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  // 3. Disappearing cross animated demo ('xcross')
  const xPanel = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.gold, 'stroke-width': 4 }, xPanel);
  T(xPanel, 0, -172, '3. DISAPPEARING CROSS (Na₂S₂O₃ + HCl → SULFUR)', { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Top-down view of flask over X
  E('rect', { x: -302, y: -120, width: 220, height: 220, rx: 18, fill: '#F8FAFC', stroke: '#94A3B8', 'stroke-width': 4 }, xPanel);
  const bigX = E('path', { d: 'M-242,-60 L-142,40 M-142,-60 L-242,40', stroke: '#0F172A', 'stroke-width': 14, 'stroke-linecap': 'round' }, xPanel);
  const cloudDisk = E('circle', { cx: -192, cy: -10, r: 92, fill: '#FDE047', opacity: 0 }, xPanel);
  E('circle', { cx: -192, cy: -10, r: 92, fill: 'none', stroke: '#64748B', 'stroke-width': 5 }, xPanel);
  T(xPanel, -192, 128, 'Yellow sulfur clouds X', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FDE047' });
  // Maths card on right
  E('rect', { x: -45, y: -124, width: 370, height: 228, rx: 16, fill: 'rgba(15,23,42,0.88)', stroke: '#38BDF8', 'stroke-width': 3 }, xPanel);
  T(xPanel, 140, -86, 'RATE ∝ 1 / TIME', { size: 25, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(xPanel, 140, -42, 'Shorter time = FASTER rate!', { size: 19, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(xPanel, 140, 2, 'Run A: 60 s   vs   Run B: 15 s', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(xPanel, 140, 42, '(1/15) ÷ (1/60) = 60 ÷ 15 = 4× FASTER!', { size: 16.5, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });
  T(xPanel, 140, 82, 'Same amount of sulfur — just forms faster!', { size: 16.5, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });
  E('rect', { x: -322, y: 146, width: 644, height: 50, rx: 12, fill: 'rgba(127,29,29,0.55)', stroke: '#FF6B6B', 'stroke-width': 2.5 }, xPanel);
  T(xPanel, 0, 178, 'Limits: Subjective judgement · Gives 1 rate value (not a continuous curve)!', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });

  // 4. Colorimeter schematic ('colorim')
  const colPanel = G(d.fg);
  E('rect', { x: -355, y: -185, width: 710, height: 370, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.violet, 'stroke-width': 4 }, colPanel);
  T(colPanel, 0, -138, '4. COLORIMETRY — CONTINUOUS & OBJECTIVE!', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Lamp -> Beam -> Cuvette -> Detector -> Meter
  E('circle', { cx: -260, cy: -10, r: 34, fill: ball('#FFE45C', '#F59E0B'), stroke: '#FFF7C2', 'stroke-width': 3 }, colPanel);
  T(colPanel, -260, 50, 'Lamp', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: -222, y: -18, width: 146, height: 16, fill: '#FFE45C', opacity: 0.7 }, colPanel);
  // Cuvette
  E('rect', { x: -76, y: -74, width: 92, height: 128, rx: 10, fill: 'rgba(167,139,250,0.45)', stroke: '#CFE7F5', 'stroke-width': 4 }, colPanel);
  T(colPanel, -30, -4, 'Cuvette', { size: 17, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(colPanel, -30, 82, 'Coloured soln', { size: 16.5, weight: 700, anchor: 'middle', fill: '#C4B5FD', font: FB });
  // Transmitted beam (dimmer)
  const txBeam = E('rect', { x: 16, y: -18, width: 132, height: 16, fill: '#FFE45C', opacity: 0.45 }, colPanel);
  // Detector
  E('rect', { x: 148, y: -56, width: 158, height: 92, rx: 14, fill: '#1E293B', stroke: '#56D69B', 'stroke-width': 3.5 }, colPanel);
  T(colPanel, 227, -20, 'ABSORBANCE', { size: 16.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const absRead = T(colPanel, 227, 18, '0.42', { size: 28, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  E('rect', { x: -320, y: 110, width: 640, height: 52, rx: 12, fill: 'rgba(20,83,45,0.55)', stroke: '#56D69B', 'stroke-width': 2.5 }, colPanel);
  T(colPanel, 0, 143, 'Measures light absorbed continuously — zero human eye guesswork!', { size: 18.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });

  // 5. SHOWPIECE: Gas-Volume vs Time Curve Explorer ('curve'..'compare')
  // Coordinate system: x(s) = -265 + s * 4.5 (0..120s -> -265..275), y(v) = 104 - v * 3.1 (0..80cm³ -> 104..-144)
  const gx = s => -265 + s * 4.5;
  const gy = v => 104 - v * 3.1;
  const gPanel = G(d.fg);
  E('rect', { x: -358, y: -244, width: 716, height: 488, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.gold, 'stroke-width': 4 }, gPanel);
  const gTitle = T(gPanel, 0, -200, 'GAS-VOLUME vs TIME CURVE — 3 STAGES', { size: 21.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Grid lines
  [20, 40, 60, 72].forEach(v => {
    const yy = gy(v);
    E('line', { x1: gx(0), y1: yy, x2: gx(120), y2: yy, stroke: v === 72 ? '#56D69B' : '#334155', 'stroke-width': v === 72 ? 2 : 1.5, 'stroke-dasharray': '5 5', opacity: v === 72 ? 0.65 : 0.6 }, gPanel);
    T(gPanel, gx(0) - 10, yy + 6, String(v), { size: 15.5, weight: 800, anchor: 'end', fill: v === 72 ? '#56D69B' : '#94A3B8', font: FB });
  });
  [0, 20, 40, 60, 80, 100, 120].forEach(s => {
    const xx = gx(s);
    E('line', { x1: xx, y1: gy(0), x2: xx, y2: gy(0) + 7, stroke: '#94A3B8', 'stroke-width': 2.5 }, gPanel);
    T(gPanel, xx, gy(0) + 25, String(s), { size: 15.5, weight: 700, anchor: 'middle', fill: '#94A3B8', font: FB });
  });
  // Axes
  E('line', { x1: gx(0), y1: gy(82), x2: gx(0), y2: gy(0), stroke: '#CBD5E1', 'stroke-width': 3.5 }, gPanel);
  E('line', { x1: gx(0), y1: gy(0), x2: gx(124), y2: gy(0), stroke: '#CBD5E1', 'stroke-width': 3.5 }, gPanel);
  T(gPanel, 15, gy(0) + 49, 'Time (s)', { size: 17.5, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });
  const gyLbl = T(gPanel, -320, -22, 'Gas volume (cm³)', { size: 17.5, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });
  gyLbl.setAttribute('transform', 'rotate(-90 -320 -22)');

  // Curve A: 2g marble lumps -> (0,0), (10,26), (20,44), (40,60), (60,67), (80,71), (100,72), (120,72)
  const ptsA = [[0,0],[10,26],[20,44],[40,60],[60,67],[80,71],[100,72],[120,72]].map(([s,v]) => [gx(s), gy(v)]);
  const pathA = E('path', { d: openPath(ptsA), fill: 'none', stroke: '#38BDF8', 'stroke-width': 5, 'stroke-linecap': 'round', pathLength: 1 }, gPanel);
  // Stage callouts on Curve A
  const gStages = G(gPanel);
  T(gStages, gx(14), gy(20), '1. Steepest\n(max conc)', { size: 15.5, weight: 800, fill: '#38BDF8', lh: 19 });
  T(gStages, gx(48), gy(50), '2. Shallower\n(conc falls)', { size: 15.5, weight: 800, fill: '#BAE6FD', lh: 19 });
  T(gStages, gx(98), gy(78), '3. FLAT (limiting gone!)', { size: 16, weight: 800, anchor: 'middle', fill: '#56D69B' });

  // Mean rate trap markers ('meanrate')
  const gMean = G(gPanel);
  E('line', { x1: gx(100), y1: gy(72), x2: gx(100), y2: gy(0), stroke: '#56D69B', 'stroke-width': 3, 'stroke-dasharray': '6 5' }, gMean);
  E('circle', { cx: gx(100), cy: gy(72), r: 7, fill: '#56D69B', stroke: '#FFFFFF', 'stroke-width': 2 }, gMean);
  T(gMean, gx(100), gy(79), 'Finishes: 100 s ✓', { size: 16, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const trap120 = chip(gMean, '✗ NOT 120 s!', { size: 15, fill: '#7F1D1D', stroke: '#FF6B6B', sw: 2, color: '#FFE45C' });
  tr(trap120, gx(114), gy(38));

  // Tangent Gradient Ruler overlay ('tangent') at (20, 44): passes through (0, 20) and (40, 68)
  const gTan = G(gPanel);
  // Right-angle rise/run triangle
  E('line', { x1: gx(0), y1: gy(20), x2: gx(40), y2: gy(20), stroke: '#F5B731', 'stroke-width': 3, 'stroke-dasharray': '6 5' }, gTan);
  E('line', { x1: gx(40), y1: gy(20), x2: gx(40), y2: gy(68), stroke: '#F5B731', 'stroke-width': 3, 'stroke-dasharray': '6 5' }, gTan);
  const tanLine = E('line', { x1: gx(0), y1: gy(20), x2: gx(40), y2: gy(68), stroke: '#FFE45C', 'stroke-width': 5, 'stroke-linecap': 'round' }, gTan);
  E('circle', { cx: gx(20), cy: gy(44), r: 7.5, fill: '#FF6B6B', stroke: '#FFFFFF', 'stroke-width': 2.5 }, gTan);
  E('circle', { cx: gx(0), cy: gy(20), r: 5.5, fill: '#FFE45C' }, gTan);
  E('circle', { cx: gx(40), cy: gy(68), r: 5.5, fill: '#FFE45C' }, gTan);
  T(gTan, gx(25), gy(8), 'Δx = 40 − 0 = 40 s', { size: 16, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(gTan, gx(46), gy(42), 'Δy = 68 − 20\n= 48 cm³', { size: 16, weight: 800, fill: '#FFE45C', lh: 21 });
  T(gTan, gx(52), gy(74), 'Tangent at 20 s', { size: 16.5, weight: 800, fill: '#FF6B6B' });

  // Comparison curves ('compare'): Curve B (2g powder, SAME 72) & Curve C (1g halved limiting, HALF 36)
  const gComp = G(gPanel);
  const clipB = E('clipPath', { id: 'crClipB' }, defs());
  const rectB = E('rect', { x: gx(0) - 5, y: gy(85), width: 0, height: 280 }, clipB);
  const clipC = E('clipPath', { id: 'crClipC' }, defs());
  const rectC = E('rect', { x: gx(0) - 5, y: gy(85), width: 0, height: 280 }, clipC);
  const ptsB = [[0,0],[8,44],[16,60],[28,69],[42,72],[120,72]].map(([s,v]) => [gx(s), gy(v)]);
  const pathB = E('path', { d: openPath(ptsB), fill: 'none', stroke: '#56D69B', 'stroke-width': 5, 'stroke-dasharray': '10 6', 'clip-path': 'url(#crClipB)' }, gComp);
  const ptsC = [[0,0],[15,18],[30,27],[50,33],[75,36],[120,36]].map(([s,v]) => [gx(s), gy(v)]);
  const pathC = E('path', { d: openPath(ptsC), fill: 'none', stroke: '#FF6B6B', 'stroke-width': 5, 'stroke-dasharray': '10 6', 'clip-path': 'url(#crClipC)' }, gComp);
  T(gComp, gx(56), gy(79), '0.30 g POWDER: steeper, SAME 72 cm³!', { size: 16, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(gComp, gx(86), gy(43), '0.15 g HALVED limiting: 36 cm³!', { size: 16, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(gComp, gx(82), gy(62), '0.30 g lumps (72 cm³)', { size: 15.5, weight: 800, anchor: 'middle', fill: '#38BDF8' });

  // Bottom readout bar inside gPanel
  E('rect', { x: -332, y: 166, width: 664, height: 62, rx: 13, fill: 'rgba(15,23,42,0.92)', stroke: SCI11.gold, 'stroke-width': 2.5 }, gPanel);
  const gFoot1 = T(gPanel, 0, 193, 'Steepest at t = 0 → gets shallower → horizontal plateau (rate = 0)!', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const gFoot2 = T(gPanel, 0, 217, 'Final plateau volume depends ONLY on amount of limiting reactant!', { size: 16.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  // 6. Equal-moles HCl trap ('molestrap')
  const molComp = sci11Compare(d.fg,
    { title: 'EXP 1: 25 cm³ · 2.0 mol/dm³', col: '#38BDF8', body: '• Moles HCl = **2.0 × 0.025 = 0.050 mol**\n• Higher conc → **FASTER initial rate** (steeper curve)!' },
    { title: 'EXP 2: 50 cm³ · 1.0 mol/dm³', col: '#56D69B', body: '• Moles HCl = **1.0 × 0.050 = 0.050 mol**\n• Equal limiting moles → **EXACT SAME final H₂ volume!**' },
    { w: 724 });

  d.shot(0, { set: 'stage', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('gasmass') - 0.05, { set: 'stage', cast: { mole: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('xcross') - 0.05, { set: 'stage', cast: { rohan: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('colorim') - 0.05, { set: 'stage', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('curve') - 0.05, { set: 'stage', cast: { mole: { x: 205, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('meanrate') - 0.05, { set: 'stage', cast: { joule: { x: 205, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('tangent') - 0.05, { set: 'stage', cast: { joule: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('compare') - 0.05, { set: 'stage', cast: { mole: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('molestrap') - 0.05, { conf: 'dr_patel', cast: { dr_patel: { x: 240, y: 455, s: 1.0, mood: 'happy' } } });

  d.pop(cRateDef, at('ratedef') + 0.06, end('ratedef') + 0.12, 780, 370);
  d.pop(appPanel, at('gasmass') + 0.05, end('gasmass') + 0.12, 780, 378);
  d.pop(xPanel, at('xcross') + 0.05, end('xcross') + 0.12, 780, 375);
  d.pop(colPanel, at('colorim') + 0.05, end('colorim') + 0.12, 780, 375);
  d.pop(gPanel, at('curve') + 0.05, end('compare') + 0.15, 780, 384);
  d.pop(molComp, at('molestrap') + 0.06, end('molestrap') + 0.2, 785, 375);

  return t => {
    d.upd(t);
    // Apparatus animation
    if (t >= at('gasmass') - 0.05 && t <= end('gasmass') + 0.2) {
      bub1.upd(t, 1); bub2.upd(t, 1);
      const p = P(t, at('gasmass') + 0.2, 4.5, easeOut);
      tr(plunger, p * 50, 0);
      setText(syrRead, Math.round(p * 48) + ' cm³');
      setText(balRead, (142.80 - p * 0.24).toFixed(2) + ' g');
    }
    // Disappearing cross clouding
    if (t >= at('xcross') - 0.05 && t <= end('xcross') + 0.2) {
      const pc = P(t, at('xcross') + 0.4, 4.0, linear);
      op(bigX, 1 - 0.9 * pc);
      attr(cloudDisk, 'opacity', (0.88 * pc).toFixed(3));
    }
    // Colorimeter beam readout
    if (t >= at('colorim') - 0.05 && t <= end('colorim') + 0.2) {
      const pc = P(t, at('colorim') + 0.2, 3.2, ease);
      attr(txBeam, 'opacity', (0.75 - 0.55 * pc).toFixed(3));
      setText(absRead, (0.12 + 0.68 * pc).toFixed(2));
    }
    // Graph Showpiece
    if (t >= at('curve') - 0.05 && t <= end('compare') + 0.25) {
      const pA = P(t, at('curve') + 0.15, 1.3, easeOut);
      pathA.setAttribute('stroke-dasharray', '1 1');
      pathA.setAttribute('stroke-dashoffset', (1 - pA).toFixed(3));
      const inMean = t >= at('meanrate') - 0.05 && t < at('tangent') - 0.05;
      const inTan = t >= at('tangent') - 0.05 && t < at('compare') - 0.05;
      const inComp = t >= at('compare') - 0.05;
      op(gStages, !inMean && !inTan && !inComp ? P(t, mid('curve', 0.25), 0.4) : 0);
      op(gMean, inMean ? P(t, at('meanrate') + 0.1, 0.35) : 0);
      op(gTan, inTan ? P(t, at('tangent') + 0.1, 0.4) : 0);
      op(gComp, inComp ? 1 : 0);
      if (inComp) {
        const pB = P(t, at('compare') + 0.15, 0.9, easeOut);
        const pC = P(t, mid('compare', 0.48), 0.9, easeOut);
        attr(rectB, 'width', (555 * pB).toFixed(1));
        attr(rectC, 'width', (555 * pC).toFixed(1));
      }
      if (inMean) {
        setText(gTitle, 'MEAN RATE = ΔQUANTITY ÷ TIME (FINISH TIME!)');
        setText(gFoot1, 'First 20 s: 44 ÷ 20 = 2.2 cm³/s   ·   Overall: 72 ÷ 100 = 0.72 cm³/s ✓');
        setText(gFoot2, 'TRAP: Reaction finished at 100 s — NEVER divide by recording time 120 s!');
      } else if (inTan) {
        setText(gTitle, 'INSTANTANEOUS RATE = TANGENT GRADIENT (Δy ÷ Δx)');
        setText(gFoot1, 'Tangent at 20 s passes through (0, 20) and (40, 68)');
        setText(gFoot2, 'Gradient = (68 − 20) ÷ (40 − 0) = 48 ÷ 40 = 1.2 cm³/s!');
      } else if (inComp) {
        setText(gTitle, 'COMPARING CURVES: POWDER vs LUMP vs HALVED LIMITING');
        setText(gFoot1, '0.30 g powder: STEEPER, SAME 72 cm³ plateau (same limiting moles!)');
        setText(gFoot2, '0.15 g marble (halved limiting reactant): HALF plateau = 36 cm³!');
      } else {
        setText(gTitle, 'GAS-VOLUME vs TIME CURVE — 3 STAGES');
        setText(gFoot1, 'Steepest at t = 0 → gets shallower → horizontal plateau (rate = 0)!');
        setText(gFoot2, 'Final plateau volume depends ONLY on amount of limiting reactant!');
      }
    }
  };
});
