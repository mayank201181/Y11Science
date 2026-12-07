/* Scene 5: Transformers & the National Grid. Bespoke animated Laminated Soft-Iron Core Step-Up Transformer
   (pulsating alternating flux + 'AC ONLY — DC FAILS!' stamp), Turns Ratio Vp/Vs = Np/Ns (200->1,000 turns: 230->1,150 V),
   Ideal Power VpIp = VsIs (115 W -> 0.1 A), Step-Down Sanity Check (800->200 turns: 240->60 V),
   Bespoke animated National Grid Tower Chain (25 kV -> Step-Up 400 kV -> Step-Down 230 V),
   P = VI & P_loss = I²R cascade, and Cable Heat Loss Bar Showdown (10 MW vs 1 kW = 10,000x saving!). */
scene('transformers', S => {
  const { at, end, mid } = S;
  const d = sci11Director(S);

  d.add('room', sci11Room(d.bg));
  d.add('stage', sci11StageBg(d.bg));
  d.who('rohan'); d.who('dr_patel'); d.who('cell'); d.who('mole'); d.who('joule');

  // Helper: Draw a clean laminated soft-iron core transformer inside a parent group
  function drawTransformer(parent, o) {
    o = o || {};
    const g = G(parent);
    // Laminated soft-iron rectangular core (3 layered borders to show laminations)
    E('rect', { x: -165, y: -90, width: 330, height: 180, rx: 14, fill: '#334155', stroke: '#94A3B8', 'stroke-width': 4 }, g);
    E('rect', { x: -155, y: -80, width: 310, height: 160, rx: 10, fill: 'none', stroke: '#64748B', 'stroke-width': 2, 'stroke-dasharray': '6 4' }, g);
    E('rect', { x: -115, y: -42, width: 230, height: 84, rx: 8, fill: '#0C1826', stroke: '#94A3B8', 'stroke-width': 3 }, g);
    T(g, 0, -6, 'LAMINATED', { size: 15, weight: 800, anchor: 'middle', fill: '#CBD5E1' });
    T(g, 0, 16, 'SOFT-IRON CORE', { size: 15, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    // Animated alternating magnetic flux loop inside core
    const fluxPath = E('rect', { x: -140, y: -66, width: 280, height: 132, rx: 10, fill: 'none', stroke: '#FFE45C', 'stroke-width': 4, 'stroke-dasharray': '18 14' }, g);
    // Primary coil (left limb, fewer turns -> step-up visual!)
    for (let i = 0; i < 5; i++) E('line', { x1: -182, y1: -50 + i * 24, x2: -104, y2: -50 + i * 24, stroke: '#38BDF8', 'stroke-width': 6, 'stroke-linecap': 'round' }, g);
    E('line', { x1: -222, y1: -50, x2: -182, y2: -50, stroke: '#38BDF8', 'stroke-width': 4 }, g);
    E('line', { x1: -222, y1: 46, x2: -182, y2: 46, stroke: '#38BDF8', 'stroke-width': 4 }, g);
    T(g, -264, -10, o.inTop || 'PRIMARY', { size: 17, weight: 800, anchor: 'middle', fill: '#38BDF8' });
    T(g, -264, 16, o.inSub || 'Vp · Np', { size: 17, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    // Secondary coil (right limb, more turns!)
    for (let i = 0; i < 9; i++) E('line', { x1: 104, y1: -56 + i * 14, x2: 182, y2: -56 + i * 14, stroke: '#56D69B', 'stroke-width': 5, 'stroke-linecap': 'round' }, g);
    E('line', { x1: 182, y1: -56, x2: 222, y2: -56, stroke: '#56D69B', 'stroke-width': 4 }, g);
    E('line', { x1: 182, y1: 56, x2: 222, y2: 56, stroke: '#56D69B', 'stroke-width': 4 }, g);
    T(g, 266, -10, o.outTop || 'SECONDARY', { size: 17, weight: 800, anchor: 'middle', fill: '#56D69B' });
    T(g, 266, 16, o.outSub || 'Vs · Ns', { size: 17, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    g.fluxPath = fluxPath;
    return g;
  }

  // 1. Transformer Construction (Laminated Soft-Iron Core + Mutual Induction)
  const gHow = G(d.fg);
  E('rect', { x: -360, y: -230, width: 720, height: 460, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.sky, 'stroke-width': 4 }, gHow);
  T(gHow, 0, -186, 'STEP-UP TRANSFORMER — MUTUAL INDUCTION', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const trHow = drawTransformer(gHow, { inTop: 'PRIMARY', inSub: 'Np turns', outTop: 'SECONDARY', outSub: 'Ns turns' });
  tr(trHow, 0, -26);
  T(gHow, 0, 114, '• **Soft-iron core** concentrates & channels magnetic flux between coils', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#38BDF8', font: FB });
  T(gHow, 0, 152, '• **Laminated plates** cut wasted **eddy-current** heat in the iron core!', { size: 19, weight: 800, anchor: 'middle', fill: '#E2E8F0', boldFill: '#56D69B', font: FB });
  T(gHow, 0, 190, '• Coils are **electrically separate** — linked ONLY by changing magnetic flux!', { size: 18.5, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });

  // 2. AC ONLY — DC FAILS! (Red Stamp Showpiece!)
  const gAC = G(d.fg);
  E('rect', { x: -360, y: -230, width: 720, height: 460, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.gold, 'stroke-width': 4 }, gAC);
  T(gAC, 0, -186, 'WHY TRANSFORMERS REQUIRE ALTERNATING CURRENT (AC)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const trAC = drawTransformer(gAC, { inTop: '12 V DC', inSub: 'Steady I', outTop: 'OUTPUT', outSub: '0.0 V!' });
  tr(trAC, 0, -34);
  const dcStamp = sci11Stamp(gAC, 'AC ONLY — DC FAILS!', '#EF4444');
  tr(dcStamp, 0, 92, 0.88);
  T(gAC, 0, 174, 'Steady DC = **constant flux** (0 V out) · **AC (50 Hz mains)** = **changing flux!**', { size: 18.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB });

  // 3. Turns Ratio Equation Vp / Vs = Np / Ns (Step-Up Worked Example)
  const gTurns = G(d.fg);
  E('rect', { x: -360, y: -230, width: 720, height: 460, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.violet, 'stroke-width': 4 }, gTurns);
  T(gTurns, 0, -184, 'TURNS RATIO EQUATION:  Vp ÷ Vs = Np ÷ Ns', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const cmpType = sci11Compare(gTurns,
    { title: 'STEP-UP (Ns > Np)', col: SCI11.good, body: 'More secondary turns\n→ **Vs > Vp** (raises V)' },
    { title: 'STEP-DOWN (Ns < Np)', col: SCI11.sky, body: 'Fewer secondary turns\n→ **Vs < Vp** (lowers V)' },
    { w: 660 });
  tr(cmpType, 0, -56, 0.86);
  const workTurns = sci11Card(gTurns,
    '**WORKED STEP-UP:** Np = **200**, Ns = **1,000**, Vp = **230 V AC**\nVs = 230 × (1,000 ÷ 200) = 230 × 5 = **1,150 V**!',
    { w: 660, size: 22, icon: 'tick', stroke: SCI11.gold, boldFill: '#FFE45C' });
  tr(workTurns, 0, 134);

  // 4. Ideal Transformer Power Conservation Vp Ip = Vs Is
  const gPow = G(d.fg);
  E('rect', { x: -360, y: -230, width: 720, height: 460, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.emerald, 'stroke-width': 4 }, gPow);
  T(gPow, 0, -184, 'IDEAL (100% EFFICIENT) POWER:  Vp × Ip = Vs × Is', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const stepsPow = sci11Steps(gPow, 'POWER IN = POWER OUT (SAME 115 W!)', [
    ['INPUT', 'Vp × Ip = **230 V × 0.5 A = 115 W**'],
    ['OUTPUT', 'Vs = **1,150 V** → Is = 115 ÷ 1,150 = **0.1 A**'],
    ['CHECK', 'Voltage **× 5**  ⇒  Current **÷ 5** (conserved!)'],
  ], { w: 676, stroke: SCI11.emerald });
  tr(stepsPow, 0, -16);
  const powWarn = chip(gPow, 'Transformers NEVER create extra power — raising V lowers I!', { size: 19, fill: '#14532D', stroke: '#56D69B', sw: 2.5, color: '#FFE45C' });
  tr(powWarn, 0, 174);

  // 5. Step-Down Sanity Check (800 -> 200 turns, 240 V -> 60 V)
  const gSD = G(d.fg);
  const sdCard = sci11Card(gSD,
    '**STEP-DOWN SANITY CHECK:**\n• Np = **800 turns**, Ns = **200 turns**, Vp = **240 V AC**\n• Vs = 240 × (200 ÷ 800) = 240 × 0.25 = **60 V**!\n\n✗ Never flip the ratio — fewer secondary turns ALWAYS gives **lower Vs**!',
    { w: 700, size: 24, tab: 'STEP-DOWN CHECK', tabCol: '#0284C7', stroke: SCI11.sky, boldFill: '#56D69B' });
  tr(sdCard, 0, 0);

  // 6. Bespoke Animated National Grid Tower Chain (25 kV -> Step-Up 400 kV -> Step-Down 230 V)
  const gGrid = G(d.fg);
  E('rect', { x: -360, y: -230, width: 720, height: 460, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.gold, 'stroke-width': 4 }, gGrid);
  T(gGrid, 0, -186, 'THE NATIONAL GRID: HIGH VOLTAGE → LOW CURRENT!', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Animated transmission wire across top
  const gridCable = wire(gGrid, [[-295, -56], [-185, -56], [-45, -88], [95, -88], [215, -56], [295, -56]], { color: '#FFE45C', dotColor: '#38BDF8', spacing: 68 });
  // Stage 1: Power Station (25 kV)
  E('rect', { x: -332, y: -38, width: 102, height: 86, rx: 10, fill: '#1E3A5F', stroke: '#38BDF8', 'stroke-width': 3 }, gGrid);
  T(gGrid, -281, -4, 'POWER\nSTATION', { size: 15, weight: 800, anchor: 'middle', fill: '#FFFFFF', lh: 19 });
  T(gGrid, -281, 36, '25 kV', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Stage 2: Step-Up Transformer
  E('rect', { x: -206, y: -32, width: 98, height: 80, rx: 10, fill: '#14532D', stroke: '#56D69B', 'stroke-width': 3 }, gGrid);
  T(gGrid, -157, 2, 'STEP-UP\nTRANSF.', { size: 14.5, weight: 800, anchor: 'middle', fill: '#56D69B', lh: 19 });
  T(gGrid, -157, 38, '↑ V  ↓ I', { size: 16, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Stage 3: Two Transmission Pylons (132-400 kV)
  [-45, 95].forEach(px => {
    E('path', { d: `M${px - 22},48 L${px},-88 L${px + 22},48 M${px - 28},-54 L${px + 28},-54 M${px - 18},-16 L${px + 18},-16`, fill: 'none', stroke: '#CBD5E1', 'stroke-width': 3.5, 'stroke-linejoin': 'round' }, gGrid);
  });
  const pylonBadge = chip(gGrid, '132–400 kV  ·  ↑V  ↓I  ↓↓I²R', { size: 18, fill: '#451A03', stroke: '#F5B731', sw: 2.5, color: '#FFE45C' });
  tr(pylonBadge, 25, -126);
  // Stage 4: Step-Down Transformer
  E('rect', { x: 146, y: -32, width: 100, height: 80, rx: 10, fill: '#4C1D95', stroke: '#A78BFA', 'stroke-width': 3 }, gGrid);
  T(gGrid, 196, 2, 'STEP-DOWN\nSUBSTAT.', { size: 14, weight: 800, anchor: 'middle', fill: '#DDD6FE', lh: 19 });
  T(gGrid, 196, 38, '↓ V safe', { size: 16, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Stage 5: Homes (230 V)
  E('path', { d: 'M258,-2 L294,-38 L330,-2 L330,48 L258,48 Z', fill: '#0F766E', stroke: '#99F6E4', 'stroke-width': 3 }, gGrid);
  T(gGrid, 294, 12, 'HOMES', { size: 15, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(gGrid, 294, 36, '230 V', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(gGrid, 0, 114, 'Step **UP** near power station → low cable current → **high efficiency!**', { size: 20, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB });
  T(gGrid, 0, 154, 'Step **DOWN** in stages near towns → **safe 230 V AC** supply!', { size: 20, weight: 800, anchor: 'middle', fill: '#E2E8F0', boldFill: '#FFE45C', font: FB });

  // 7. Equation Cascade: P = VI -> P_loss = I²R
  const gLoss = G(d.fg);
  const stepsLoss = sci11Steps(gLoss, 'WHY HIGH VOLTAGE SLASHES CABLE HEAT LOSS', [
    ['1. FIXED P', '**P = V × I** → raising **V** lowers **current I**'],
    ['2. HEAT LOSS', 'Cable heating is **P_loss = I² × R** (scales with **I²**!)'],
    ['3. SQUARED!', 'Halve current (**½ I**) → **(½)² = ¼** heat loss!'],
  ], { w: 720, stroke: SCI11.gold });
  tr(stepsLoss, 0, -24);
  const lossTrap = chip(gLoss, 'NEVER use P = VI with grid voltage for cable heat — use P_loss = I²R!', { size: 18, fill: '#7F1D1D', stroke: '#FF6B6B', sw: 2.5, color: '#FFFFFF' });
  tr(lossTrap, 0, 162);

  // 8. Animated Cable Heat Loss Bar Showdown (1 MW through 10 Ω: 1,000 V vs 100,000 V)
  const gNum = G(d.fg);
  E('rect', { x: -360, y: -230, width: 720, height: 460, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.emerald, 'stroke-width': 4 }, gNum);
  T(gNum, 0, -186, 'PROOF: 1 MW SENT THROUGH 10 Ω CABLES', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Bar 1: Low Voltage 1,000 V -> 10 MW LOST!
  E('rect', { x: -328, y: -138, width: 656, height: 122, rx: 14, fill: 'rgba(239,68,68,0.12)', stroke: '#FF6B6B', 'stroke-width': 3 }, gNum);
  T(gNum, -304, -104, 'AT 1,000 V:  I = 1,000 A  →  P_loss = 1,000² × 10 = **10 MW LOST!**', { size: 19, weight: 800, fill: '#FFFFFF', boldFill: '#FF6B6B', font: FB });
  const barBad = meter(gNum, { w: 590, h: 30, color: '#EF4444' }); tr(barBad, -304, -74);
  // Bar 2: High Voltage 100,000 V -> 1 kW LOST!
  E('rect', { x: -328, y: 8, width: 656, height: 122, rx: 14, fill: 'rgba(34,197,94,0.12)', stroke: '#56D69B', 'stroke-width': 3 }, gNum);
  T(gNum, -304, 42, 'AT 100,000 V (×100):  I = 10 A  →  P_loss = 10² × 10 = **1,000 W (1 kW)!**', { size: 19, weight: 800, fill: '#FFFFFF', boldFill: '#56D69B', font: FB });
  const barGood = meter(gNum, { w: 590, h: 30, color: '#56D69B' }); tr(barGood, -304, 72);
  const saveChip = chip(gNum, '100× HIGHER VOLTAGE  →  10,000× LESS WASTED HEAT!', { size: 21, fill: '#14532D', stroke: '#56D69B', sw: 3, color: '#FFE45C' });
  tr(saveChip, 0, 178);

  d.shot(0, { set: 'stage', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('aconly') - 0.05, { set: 'stage', cast: { joule: { x: 205, y: 475, s: 0.96, mood: 'annoyed' } } })
    .shot(at('turns') - 0.05, { set: 'stage', cast: { mole: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('power') - 0.05, { set: 'stage', cast: { rohan: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('stepdown') - 0.05, { set: 'room', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'deadpan' } } })
    .shot(at('grid') - 0.05, { set: 'stage', cast: { joule: { x: 205, y: 475, s: 0.96, mood: 'smug' } } })
    .shot(at('loss') - 0.05, { set: 'stage', cast: { joule: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('numbers') - 0.05, { set: 'stage', cast: { cell: { x: 205, y: 475, s: 0.96, mood: 'happy' } } });

  d.shake(mid('aconly', 0.22), 9);

  d.pop(gHow, at('how') + 0.05, end('how') + 0.2, 780, 385);
  d.pop(gAC, at('aconly') + 0.05, end('aconly') + 0.2, 780, 385);
  d.pop(gTurns, at('turns') + 0.05, end('turns') + 0.2, 780, 385);
  d.pop(gPow, at('power') + 0.05, end('power') + 0.2, 780, 385);
  d.pop(gSD, at('stepdown') + 0.05, end('stepdown') + 0.2, 780, 385);
  d.pop(gGrid, at('grid') + 0.05, end('grid') + 0.2, 780, 385);
  d.pop(gLoss, at('loss') + 0.05, end('loss') + 0.2, 780, 385);
  d.pop(gNum, at('numbers') + 0.05, end('numbers') + 0.3, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('how') && t <= end('how') + 0.3) {
      // Alternating sinusoidal flux sweep around laminated soft-iron core!
      const off = Math.sin((t - at('how')) * 4.5) * 42;
      attr(trHow.fluxPath, 'stroke-dashoffset', off);
      op(trHow.fluxPath, 0.55 + 0.45 * Math.abs(Math.cos((t - at('how')) * 4.5)));
    }
    if (t >= at('aconly') && t <= end('aconly') + 0.3) {
      // Flat frozen DC flux line + red stamp slamming down!
      attr(trAC.fluxPath, 'stroke', '#64748B');
      attr(trAC.fluxPath, 'stroke-dasharray', 'none');
      dcStamp.set(P(t, mid('aconly', 0.22), 0.35, linear));
    }
    if (t >= at('power') && t <= end('power') + 0.3) {
      const f = P(t, at('power') + 0.15, Math.max(1.8, end('power') - at('power') - 1.2), linear);
      stepsPow.step(1 + f * 3);
    }
    if (t >= at('grid') && t <= end('grid') + 0.3) {
      gridCable.upd(t, 85);
    }
    if (t >= at('loss') && t <= end('loss') + 0.3) {
      const f = P(t, at('loss') + 0.15, Math.max(1.8, end('loss') - at('loss') - 1.0), linear);
      stepsLoss.step(1 + f * 3);
    }
    if (t >= at('numbers') && t <= end('numbers') + 0.3) {
      const f1 = P(t, mid('numbers', 0.12), 0.8, easeOut);
      const f2 = P(t, mid('numbers', 0.52), 0.8, easeOut);
      barBad.set(f1);
      barGood.set(f2 * 0.045); // tiny sliver showing 10,000x smaller heat loss!
    }
  };
});
