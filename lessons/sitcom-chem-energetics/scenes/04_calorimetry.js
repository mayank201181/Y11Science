/* Scene 4: Calorimetry: q = mcΔT & practicals.
   q = m × c × ΔT formula & specific heat capacity c = 4.2 ->
   SHOWPIECE 1: Spirit Burner + Copper Can Rig stamping "m = MASS OF WATER, NOT FUEL!" + Immediate Cap Animation ->
   SHOWPIECE 2: Polystyrene Boba-Cup Neutralisation Rig + Animated Cooling-Line Extrapolation Graph ->
   Sources of Error (smaller |ΔH|) -> Error-Reduction Checklist. */
scene('calorimetry', S => {
  const { at, end, mid } = S;
  const d = sci11Director(S);

  d.add('room', sci11Room(d.bg));
  d.add('stage', sci11StageBg(d.bg));
  d.who('rohan'); d.who('dr_patel'); d.who('joule'); d.who('mole');

  // 1. Hero Formula Panel ('caldef' + 'shc')
  const eqPanel = G(d.fg);
  E('rect', { x: -358, y: -228, width: 716, height: 456, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.gold, 'stroke-width': 4 }, eqPanel);
  T(eqPanel, 0, -182, 'CALORIMETRY — MEASURING ENERGY FROM ΔT', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: -240, y: -146, width: 480, height: 92, rx: 18, fill: 'rgba(245,183,49,0.16)', stroke: '#FFE45C', 'stroke-width': 3.5 }, eqPanel);
  T(eqPanel, 0, -84, 'q  =  m  ×  c  ×  ΔT', { size: 46, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  const vars = [
    [-245, 22, 'q', 'Energy (J)', 'Joules — divide by 1,000 for kJ!', '#FFE45C'],
    [-82, 22, 'm', 'Mass (g)', 'WATER / SOLUTION heated!', '#38BDF8'],
    [82, 22, 'c', '4.2 J/g/°C', 'Heats 1 g water by 1 °C', '#56D69B'],
    [245, 22, 'ΔT', 'Temp (°C)', 'Temperature change', '#FF6B6B'],
  ].map(([cx, cy, sym, t1, t2, col]) => {
    const b = G(eqPanel);
    E('rect', { x: cx - 76, y: cy - 42, width: 152, height: 158, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.5 }, b);
    T(b, cx, cy + 4, sym, { size: 32, weight: 800, anchor: 'middle', fill: col });
    T(b, cx, cy + 44, t1, { size: 17, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    const lns = sci11Wrap(t2, 15, 134, FB, 700);
    lns.forEach((ln, k) => T(b, cx, cy + 74 + k * 20, ln, { size: 15, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB }));
    return b;
  });
  T(eqPanel, 0, 188, 'Dilute solutions: assume 1 cm³ = 1 g  and  c = 4.2 J g⁻¹ °C⁻¹', { size: 19, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });

  // 2. SHOWPIECE 1: Spirit Burner + Copper Can Rig ('masstrap' + 'burner')
  const burnPanel = G(d.fg);
  E('rect', { x: -358, y: -238, width: 716, height: 476, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: '#FF8A3D', 'stroke-width': 4 }, burnPanel);
  const burnTitle = T(burnPanel, 0, -196, 'SPIRIT-BURNER COMBUSTION CALORIMETRY', { size: 22.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left half: Apparatus Rig centred around x = -155
  const rigX = -155;
  // Draught shield walls
  E('rect', { x: rigX - 132, y: -110, width: 12, height: 226, rx: 4, fill: '#64748B', stroke: '#CBD5E1', 'stroke-width': 2 }, burnPanel);
  E('rect', { x: rigX + 120, y: -110, width: 12, height: 226, rx: 4, fill: '#64748B', stroke: '#CBD5E1', 'stroke-width': 2 }, burnPanel);
  T(burnPanel, rigX - 126, 134, 'Draught', { size: 14, weight: 700, anchor: 'middle', fill: '#94A3B8', font: FB });
  T(burnPanel, rigX + 126, 134, 'shield', { size: 14, weight: 700, anchor: 'middle', fill: '#94A3B8', font: FB });
  // Copper can with water
  E('rect', { x: rigX - 74, y: -102, width: 148, height: 102, rx: 8, fill: '#7C2D12', stroke: '#FB923C', 'stroke-width': 4 }, burnPanel);
  E('rect', { x: rigX - 66, y: -64, width: 132, height: 58, rx: 4, fill: '#38BDF8', opacity: 0.78 }, burnPanel);
  T(burnPanel, rigX - 16, -28, '100 g WATER', { size: 15.5, weight: 800, anchor: 'middle', fill: '#0C1826' });
  T(burnPanel, rigX - 10, -118, 'Copper can (stirrer)', { size: 15, weight: 700, anchor: 'middle', fill: '#FDBA74', font: FB });
  // Thermometer dipping into water
  const thCan = thermometer(burnPanel, 118, '#EF4444');
  tr(thCan, rigX + 48, -32, 0.72);
  // Flame
  const flameG = G(burnPanel); tr(flameG, rigX, 46);
  E('path', { d: 'M0,0 C-18,-14 -16,-36 0,-46 C16,-36 18,-14 0,0 Z', fill: '#F59E0B' }, flameG);
  E('path', { d: 'M0,-4 C-9,-12 -8,-24 0,-32 C8,-24 9,-12 0,-4 Z', fill: '#FEF08A' }, flameG);
  // Spirit burner bottle
  E('rect', { x: rigX - 42, y: 54, width: 84, height: 60, rx: 10, fill: 'rgba(200,230,250,0.16)', stroke: '#CFE7F5', 'stroke-width': 3 }, burnPanel);
  E('rect', { x: rigX - 36, y: 76, width: 72, height: 32, rx: 6, fill: '#C084FC', opacity: 0.65 }, burnPanel);
  E('rect', { x: rigX - 10, y: 44, width: 20, height: 12, rx: 3, fill: '#94A3B8' }, burnPanel);
  T(burnPanel, rigX, 98, 'ethanol', { size: 15, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });
  // Animated Snuffer Cap (drops over wick on 'burner')
  const capG = G(burnPanel);
  E('rect', { x: -16, y: -14, width: 32, height: 22, rx: 5, fill: '#F5B731', stroke: '#0C1826', 'stroke-width': 2.5 }, capG);
  T(capG, 24, 3, 'CAP!', { size: 14, weight: 800, anchor: 'start', fill: '#FFE45C' });

  // Right half: Rules / Checklist box
  E('rect', { x: 8, y: -148, width: 326, height: 286, rx: 16, fill: 'rgba(255,255,255,0.06)', stroke: SCI11.accent, 'stroke-width': 2.5 }, burnPanel);
  const bRightT = T(burnPanel, 171, -112, 'MASS RULE (q = mcΔT)', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const bL1 = T(burnPanel, 28, -68, '✓  m = 100 g WATER heated', { size: 19, weight: 800, fill: '#56D69B', font: FB });
  const bL2 = T(burnPanel, 28, -28, '✗  NEVER 1.0 g ethanol burned!', { size: 19, weight: 800, fill: '#FF6B6B', font: FB });
  const bL3 = T(burnPanel, 28, 18, '•  Weigh burner + cap before', { size: 18, weight: 700, fill: '#F8FAFC', font: FB });
  const bL4 = T(burnPanel, 28, 56, '•  Heat behind draught shield', { size: 18, weight: 700, fill: '#F8FAFC', font: FB });
  const bL5 = T(burnPanel, 28, 94, '•  Cap & reweigh IMMEDIATELY!', { size: 18, weight: 800, fill: '#FFE45C', font: FB });
  // Bottom strip
  E('rect', { x: -332, y: 158, width: 664, height: 56, rx: 14, fill: 'rgba(127,29,29,0.58)', stroke: '#FF6B6B', 'stroke-width': 2.5 }, burnPanel);
  const burnFoot = T(burnPanel, 0, 193, 'Fuel mass is ONLY for moles (n = mass ÷ Mr) — NEVER for m in q = mcΔT!', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  const massStamp = sci11Stamp(d.fg, 'm = WATER, NOT FUEL!', '#EF4444');

  // 3. SHOWPIECE 2: Polystyrene Boba-Cup Rig + Cooling-Line Extrapolation Graph ('cup' + 'extrap')
  const cupPanel = G(d.fg);
  E('rect', { x: -358, y: -238, width: 716, height: 476, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.accent, 'stroke-width': 4 }, cupPanel);
  T(cupPanel, 0, -196, 'POLYSTYRENE CUP & COOLING-LINE EXTRAPOLATION', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left side: Insulated Polystyrene Cup with lid, thermometer & stirrer
  const cupX = -205;
  E('rect', { x: -334, y: -158, width: 258, height: 306, rx: 16, fill: 'rgba(255,255,255,0.05)', stroke: '#38BDF8', 'stroke-width': 2.5 }, cupPanel);
  // Cup body
  E('path', { d: `M${cupX - 58},-62 L${cupX + 58},-62 L${cupX + 42},66 L${cupX - 42},66 Z`, fill: '#F1F5F9', stroke: '#94A3B8', 'stroke-width': 4, 'stroke-linejoin': 'round' }, cupPanel);
  E('path', { d: `M${cupX - 46},-16 L${cupX + 46},-16 L${cupX + 36},58 L${cupX - 36},58 Z`, fill: '#38BDF8', opacity: 0.72 }, cupPanel);
  // Insulating lid
  E('rect', { x: cupX - 66, y: -74, width: 132, height: 16, rx: 6, fill: '#E2E8F0', stroke: '#64748B', 'stroke-width': 3 }, cupPanel);
  // Thermometer + stirrer through lid
  const thCup = thermometer(cupPanel, 136, '#EF4444');
  tr(thCup, cupX - 14, 24, 0.78);
  E('line', { x1: cupX + 24, y1: -114, x2: cupX + 24, y2: 46, stroke: '#2DD4BF', 'stroke-width': 5, 'stroke-linecap': 'round' }, cupPanel);
  T(cupPanel, cupX, -124, 'Lid + Stirrer + Cup', { size: 17, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(cupPanel, cupX, 96, '50 cm³ + 50 cm³ = 100 cm³', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(cupPanel, cupX, 124, '1 cm³ = 1 g  →  m = 100 g!', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFFFFF' });

  // Right side: Temp vs Time Extrapolation Graph
  const gx0 = -36, gy0 = 106, gw = 342, gh = 228;
  E('rect', { x: -62, y: -158, width: 396, height: 306, rx: 16, fill: 'rgba(15,23,42,0.85)', stroke: '#FFE45C', 'stroke-width': 2.5 }, cupPanel);
  T(cupPanel, 136, -126, 'COOLING-LINE EXTRAPOLATION', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Axes
  E('line', { x1: gx0, y1: gy0 - gh + 24, x2: gx0, y2: gy0, stroke: '#94A3B8', 'stroke-width': 3 }, cupPanel);
  E('line', { x1: gx0, y1: gy0, x2: gx0 + gw, y2: gy0, stroke: '#94A3B8', 'stroke-width': 3 }, cupPanel);
  T(cupPanel, gx0 + 6, gy0 - gh + 18, 'Temp (°C)', { size: 13.5, weight: 700, fill: '#BAE6FD', font: FB });
  T(cupPanel, gx0 + gw - 10, gy0 + 22, 'Time (min)', { size: 14, weight: 700, anchor: 'end', fill: '#BAE6FD', font: FB });
  // Vertical dashed mix line at x = gx0 + 96
  const mixX = gx0 + 96;
  E('line', { x1: mixX, y1: gy0 - gh + 28, x2: mixX, y2: gy0, stroke: '#F5B731', 'stroke-width': 2, 'stroke-dasharray': '5 5' }, cupPanel);
  T(cupPanel, mixX, gy0 + 22, 'Mix!', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Baseline points (t = 0..3) at y = gy0 - 38
  const baseY = gy0 - 38;
  E('line', { x1: gx0 + 12, y1: baseY, x2: mixX, y2: baseY, stroke: '#38BDF8', 'stroke-width': 3.5 }, cupPanel);
  [18, 44, 70, 96].forEach(dx => E('circle', { cx: gx0 + dx, cy: baseY, r: 4.5, fill: '#38BDF8' }, cupPanel));
  // Cooling points sloping down from (mixX + 42, -56) to (mixX + 210, 20)
  // Line through (mixX, -74) and (mixX + 210, 10) -> slope +0.4 px/px
  const trueMaxY = -74;
  const coolPts = [[50, -54], [86, -40], [122, -25], [158, -11], [194, 4]];
  E('line', { x1: mixX + 50, y1: -54, x2: mixX + 194, y2: 4, stroke: '#FF6B6B', 'stroke-width': 3.5 }, cupPanel);
  coolPts.forEach(([dx, py]) => E('circle', { cx: mixX + dx, cy: py, r: 4.5, fill: '#FF6B6B' }, cupPanel));
  // Extrapolated dashed line back to mixX!
  const extrapLine = E('line', { x1: mixX + 50, y1: -54, x2: mixX, y2: trueMaxY, stroke: '#FFE45C', 'stroke-width': 4, 'stroke-dasharray': '7 5' }, cupPanel);
  const extrapDot = E('circle', { cx: mixX, cy: trueMaxY, r: 7, fill: '#FFE45C', stroke: '#0C1826', 'stroke-width': 2.5 }, cupPanel);
  const extrapArr = arrow(cupPanel, mixX - 18, baseY, mixX - 18, trueMaxY, { color: '#56D69B', width: 3.5, head: 10 });
  const extrapLbl = T(cupPanel, mixX + 20, trueMaxY - 4, 'True Max ΔT!', { size: 16.5, weight: 800, fill: '#56D69B' });

  E('rect', { x: -334, y: 166, width: 668, height: 50, rx: 12, fill: 'rgba(20,83,45,0.62)', stroke: '#56D69B', 'stroke-width': 2.5 }, cupPanel);
  T(cupPanel, 0, 198, 'Add BOTH volumes (25+25=50 g or 50+50=100 g) + extrapolate cooling line!', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });

  // 4. Sources of Error Panel ('errors')
  const errPanel = G(d.fg);
  E('rect', { x: -358, y: -222, width: 716, height: 444, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: '#EF4444', 'stroke-width': 4 }, errPanel);
  T(errPanel, 0, -176, 'WHY EXPERIMENTAL |ΔH| IS ALWAYS SMALLER!', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  [
    [-222, '1. HEAT LOSS', 'Escapes to air, metal can, thermometer & hot gases — BIGGEST ERROR!', '#EF4444'],
    [0, '2. INCOMPLETE', 'Incomplete combustion leaves black SOOT (carbon) on can base.', '#FF8A3D'],
    [222, '3. EVAPORATION', 'Volatile fuel evaporates from wick if not capped & reweighed fast.', '#C084FC'],
  ].forEach(([cx, head, body, col]) => {
    E('rect', { x: cx - 102, y: -136, width: 204, height: 224, rx: 16, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 3 }, errPanel);
    T(errPanel, cx, -98, head, { size: 19, weight: 800, anchor: 'middle', fill: col });
    const lns = sci11Wrap(body, 17, 176, FB, 700);
    lns.forEach((ln, k) => T(errPanel, cx, -58 + k * 25, ln, { size: 17, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB }));
  });
  E('rect', { x: -326, y: 112, width: 652, height: 80, rx: 16, fill: 'rgba(127,29,29,0.65)', stroke: '#FF6B6B', 'stroke-width': 3 }, errPanel);
  T(errPanel, 0, 146, 'Less heat reaches the water  →  smaller ΔT measured', { size: 21, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(errPanel, 0, 178, 'Experimental |ΔH| is LESS exothermic (smaller magnitude) than data book!', { size: 17.5, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });

  // 5. Error-Reduction Checklist ('fixes')
  const fixSteps = sci11Steps(d.fg, 'HOW TO REDUCE CALORIMETRY ERRORS', [
    ['Insulate', 'Use a **polystyrene cup** + **lid** to trap heat inside'],
    ['Draughts', 'Place a **draught shield** around spirit burner + copper can'],
    ['Distance', 'Keep the **flame close** to the copper can base'],
    ['Stir & Cap', '**Stir** evenly  ·  **cap & reweigh** spirit burner immediately!'],
  ], { w: 724, stroke: '#56D69B' });

  d.shot(0, { set: 'room', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('shc') - 0.05, { set: 'stage', cast: { joule: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('masstrap') - 0.05, { set: 'stage', cast: { joule: { x: 205, y: 470, s: 0.98, mood: 'annoyed' } } })
    .shot(at('burner') - 0.05, { set: 'stage', cast: { mole: { x: 205, y: 475, s: 0.96, mood: 'smug' } } })
    .shot(at('cup') - 0.05, { set: 'stage', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('extrap') - 0.05, { set: 'stage', cast: { rohan: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('errors') - 0.05, { conf: 'joule', cast: { joule: { x: 240, y: 440, s: 1.0, mood: 'annoyed' } } })
    .shot(at('fixes') - 0.05, { set: 'stage', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'happy' } } });

  d.shake(at('masstrap') + 0.12, 9);

  d.pop(eqPanel, at('caldef') + 0.05, end('shc') + 0.25, 780, 380);
  d.pop(burnPanel, at('masstrap') + 0.05, end('burner') + 0.25, 780, 384);
  d.pop(massStamp, at('masstrap') + 0.12, end('masstrap') + 0.2, 780, 345);
  d.pop(cupPanel, at('cup') + 0.05, end('extrap') + 0.25, 780, 384);
  d.pop(errPanel, at('errors') + 0.05, end('errors') + 0.2, 785, 380);
  d.pop(fixSteps, at('fixes') + 0.05, end('fixes') + 0.3, 780, 380);

  return t => {
    d.upd(t);
    // Formula cards step in during shc
    if (t >= at('caldef') && t <= end('shc') + 0.3) {
      const onShc = t >= at('shc') - 0.05;
      vars.forEach((b, i) => op(b, onShc ? P(t, at('shc') + i * 0.25, 0.35, pop) : 0.4));
    }
    // Spirit burner flame flicker + thermometer climb + cap drop on 'burner'
    if (t >= at('masstrap') - 0.05 && t <= end('burner') + 0.3) {
      if (t <= end('masstrap') + 0.25) massStamp.set(P(t, at('masstrap') + 0.12, 0.32, linear));
      const onBurn = t >= at('burner') - 0.05;
      const capP = onBurn ? P(t, mid('burner', 0.62), 0.55, easeOut) : 0;
      const flScale = (1 - capP) * (0.94 + 0.12 * Math.sin(t * 16));
      op(flameG, flScale > 0.05 ? 1 : 0);
      tr(flameG, rigX, 46, Math.max(0.01, flScale));
      tr(capG, rigX, lerp(-20, 38, capP));
      op(capG, onBurn ? P(t, mid('burner', 0.48), 0.25) : 0);
      thCan.set(0.25 + 0.65 * P(t, at('masstrap') + 0.3, 4.0, easeOut));
      setText(burnTitle, onBurn ? 'CAP & REWEIGH IMMEDIATELY (STOP EVAPORATION!)' : 'SPIRIT-BURNER COMBUSTION CALORIMETRY');
    }
    // Polystyrene cup + extrapolation animation
    if (t >= at('cup') - 0.05 && t <= end('extrap') + 0.3) {
      thCup.set(0.32 + 0.52 * P(t, at('cup') + 0.3, 2.2, easeOut));
      const onEx = t >= at('extrap') - 0.05;
      const pEx = onEx ? P(t, at('extrap') + 0.35, 0.9, easeOut) : 0;
      op(extrapLine, pEx);
      op(extrapDot, onEx ? P(t, mid('extrap', 0.45), 0.3, pop) : 0);
      extrapArr.set(onEx ? P(t, mid('extrap', 0.52), 0.6, easeOut) : 0);
      op(extrapLbl, onEx ? P(t, mid('extrap', 0.62), 0.3) : 0);
    }
    if (t >= at('fixes') && t <= end('fixes') + 0.35) {
      const f = clamp((t - at('fixes')) / Math.max(1, end('fixes') - at('fixes')));
      fixSteps.step(1 + f * 4.2);
    }
  };
});
