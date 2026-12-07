/* Scene 4: Molar gas volume & 24 dm³ balloons.
   r.t.p. definition (25 °C, 1 atm -> 24 dm³/mol) -> SHOWPIECE: Animated 24 dm³ Balloon Trio (1 mol H2, O2, CO2
   inflating synchronously to the exact same 24 dm³ line) -> Gas volume formula box ->
   10 g CaCO3 -> 2.4 dm³ CO2 worked example -> Avogadro's Law shortcut ->
   Methane gas-volume bar panel (50 cm³ CH4 + 100 cm³ O2 -> 50 cm³ CO2) + 2H2O(l) liquid warning! */
scene('gases', S => {
  const { at, end, mid } = S;
  const d = sci11Director(S);

  d.add('stage', sci11StageBg(d.bg));
  d.add('room', sci11Room(d.bg));
  d.who('rohan'); d.who('dr_patel'); d.who('mole'); d.who('joule');

  // 1. r.t.p. Definition Card ('rtp')
  const cRtp = sci11Card(d.fg,
    "**MOLAR GAS VOLUME AT r.t.p. (25 °C, 1 atm):**\n• **1 mole** of ANY gas occupies **24 dm³** (**24,000 cm³**)\n• **1 dm³ = 1 litre = 1,000 cm³**\n• IGCSE uses **r.t.p. = 24 dm³/mol** (NOT STP's 22.4!)",
    { w: 710, size: 24, tab: '24 dm³ AT r.t.p.', tabCol: '#6D28D9', stroke: SCI11.violet, boldFill: '#FFE45C' });

  // 2. SHOWPIECE: Animated 24 dm³ Balloon Trio ('balloons')
  const balPanel = G(d.fg);
  E('rect', { x: -358, y: -236, width: 716, height: 472, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.accent, 'stroke-width': 4 }, balPanel);
  T(balPanel, 0, -194, "AVOGADRO'S LAW — EQUAL MOLES = EQUAL VOLUMES", { size: 22.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Reference 24 dm³ ceiling line
  E('line', { x1: -322, y1: -136, x2: 322, y2: -136, stroke: '#56D69B', 'stroke-width': 3, 'stroke-dasharray': '10 7' }, balPanel);
  T(balPanel, 318, -146, 'EXACTLY 24 dm³', { size: 17, weight: 800, anchor: 'end', fill: '#56D69B' });

  const balloons = [
    [-212, '1 mol H₂', 'Mass = 2 g', '#38BDF8', '#0284C7'],
    [0,    '1 mol O₂', 'Mass = 32 g', '#F06A8A', '#BE123C'],
    [212,  '1 mol CO₂', 'Mass = 44 g', '#A78BFA', '#6D28D9'],
  ].map(([cx, lbl, mass, c1, c2]) => {
    const bg = G(balPanel);
    // String anchored at y = 92
    E('path', { d: `M${cx},92 Q${cx - 8},54 ${cx},18`, fill: 'none', stroke: '#CBD5E1', 'stroke-width': 3 }, bg);
    // Inflatable balloon group anchored at (cx, 18) so bottom stays on string while top reaches -136!
    const orb = G(bg);
    E('ellipse', { cx: 0, cy: -74, rx: 72, ry: 78, fill: ball(c1, c2), stroke: '#FFFFFF', 'stroke-width': 3 }, orb);
    E('polygon', { points: '-8,4 8,4 0,-4', fill: c2 }, orb);
    T(orb, 0, -82, lbl, { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(orb, 0, -50, '24 dm³', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    tr(orb, cx, 18, 0.25);
    // Mass badge below string
    E('rect', { x: cx - 76, y: 98, width: 152, height: 42, rx: 10, fill: 'rgba(255,255,255,0.08)', stroke: c1, 'stroke-width': 2.5 }, bg);
    T(bg, cx, 126, mass, { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });
    return { orb, cx };
  });
  E('rect', { x: -322, y: 156, width: 644, height: 58, rx: 14, fill: 'rgba(20,83,45,0.65)', stroke: '#56D69B', 'stroke-width': 3 }, balPanel);
  T(balPanel, 0, 192, 'Different masses (2 g vs 32 g vs 44 g) — SAME 24 dm³ volume at r.t.p.!', { size: 18.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  // 3. Gas Formula Equations ('gasform')
  const gasFormPanel = G(d.fg);
  E('rect', { x: -355, y: -205, width: 710, height: 410, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.gold, 'stroke-width': 4 }, gasFormPanel);
  T(gasFormPanel, 0, -158, 'GAS VOLUME EQUATIONS AT r.t.p.', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  [
    [-168, 'FROM MOLES → VOL', 'V (dm³) = n × 24', 'e.g. 0.50 mol × 24 = 12 dm³', '#56D69B'],
    [168,  'FROM VOL → MOLES', 'n = V (dm³) ÷ 24', 'or  n = V (cm³) ÷ 24,000', '#38BDF8'],
  ].forEach(([cx, hd, eq, sub, col]) => {
    E('rect', { x: cx - 156, y: -116, width: 312, height: 186, rx: 16, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 3 }, gasFormPanel);
    T(gasFormPanel, cx, -76, hd, { size: 18, weight: 800, anchor: 'middle', fill: col });
    T(gasFormPanel, cx, -20, eq, { size: 26, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(gasFormPanel, cx, 32, sub, { size: 17.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  });
  const cmChip = chip(gasFormPanel, 'UNIT CHECK:  cm³  ÷ 1,000  =  dm³   (1 dm³ = 1,000 cm³)', { size: 19, fill: '#78350F', stroke: '#F5B731', sw: 2.5, color: '#FFE45C' });
  tr(cmChip, 0, 128);

  // 4. Mass-to-Gas Worked Example: 10 g CaCO3 ('caco3')
  const caSteps = sci11Steps(d.fg, 'DECOMPOSING 10 g CaCO₃ → VOLUME OF CO₂', [
    ['EQUATION', 'CaCO₃(s)  →  CaO(s)  +  CO₂(g)   (1 : 1)'],
    ['MOLES', 'n(CaCO₃) = 10 ÷ 100  =  **0.1 mol**'],
    ['RATIO', '1 : 1  →  n(CO₂)  =  **0.1 mol**'],
    ['VOLUME', 'V(CO₂) = 0.1 × 24  =  **2.4 dm³**  at r.t.p. ✓'],
  ], { w: 720, stroke: SCI11.accent });

  // 5. Avogadro's Law Shortcut + Methane Combustion + Liquid Water Trap ('avoshort' + 'methane' + 'liqtrap')
  const methPanel = G(d.fg);
  E('rect', { x: -358, y: -236, width: 716, height: 472, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.sky, 'stroke-width': 4 }, methPanel);
  const methHead = T(methPanel, 0, -194, "AVOGADRO'S LAW SHORTCUT — GASES ONLY!", { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(methPanel, 0, -154, 'CH₄(g)  +  2O₂(g)  →  CO₂(g)  +  2H₂O(l)', { size: 24, weight: 800, anchor: 'middle', fill: '#FFFFFF' });

  // 4 gas/liquid columns
  const cols = [
    [-246, 'CH₄(g)', '1 part', '50 cm³', 0.5, '#38BDF8', false],
    [-82,  '2O₂(g)', '2 parts', '100 cm³', 1.0, '#F06A8A', false],
    [82,   'CO₂(g)', '1 part', '50 cm³', 0.5, '#56D69B', false],
    [246,  '2H₂O(l)', 'LIQUID!', 'NOT GAS!', 0.16, '#F5B731', true],
  ].map(([cx, fml, ratio, vol, frac, col, isLiq]) => {
    const cg = G(methPanel);
    E('rect', { x: cx - 72, y: -116, width: 144, height: 218, rx: 14, fill: isLiq ? 'rgba(127,29,29,0.35)' : 'rgba(255,255,255,0.05)', stroke: col, 'stroke-width': isLiq ? 3.5 : 2.5 }, cg);
    T(cg, cx, -84, fml, { size: 21, weight: 800, anchor: 'middle', fill: col });
    T(cg, cx, -54, ratio, { size: 17, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
    // Vertical bar inside column
    const maxH = 92;
    const bar = E('rect', { x: cx - 32, y: 58 - maxH * frac, width: 64, height: maxH * frac, rx: 8, fill: col, opacity: isLiq ? 0.45 : 0.85 }, cg);
    T(cg, cx, 88, vol, { size: 20, weight: 800, anchor: 'middle', fill: isLiq ? '#FF6B6B' : '#FFE45C' });
    cg.bar = bar; cg.maxH = maxH; cg.frac = frac; cg.isLiq = isLiq;
    return cg;
  });

  const methSub = chip(methPanel, 'GAS RATIO 1 : 2 : 1  →  50 cm³ CH₄ + 100 cm³ O₂ → 50 cm³ CO₂', { size: 17.5, fill: '#14532D', stroke: '#56D69B', sw: 2.5, color: '#FFFFFF' });
  tr(methSub, 0, 140);
  const liqWarn = chip(methPanel, '⚠ H₂O(l) IS LIQUID AT r.t.p. — NEVER COUNT AS A GAS VOLUME!', { size: 17, fill: '#7F1D1D', stroke: '#FF6B6B', sw: 3, color: '#FFE45C' });
  tr(liqWarn, 0, 194);

  d.shot(0, { set: 'stage', cast: { mole: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('balloons') - 0.05, { set: 'stage', cast: { mole: { x: 205, y: 475, s: 0.96, mood: 'smug' } } })
    .shot(at('gasform') - 0.05, { set: 'stage', cast: { joule: { x: 205, y: 475, s: 0.96, mood: 'neutral' } } })
    .shot(at('caco3') - 0.05, { set: 'stage', cast: { rohan: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('avoshort') - 0.05, { set: 'stage', cast: { mole: { x: 205, y: 475, s: 0.96, mood: 'smug' } } })
    .shot(at('methane') - 0.05, { set: 'stage', cast: { rohan: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('liqtrap') - 0.05, { set: 'room', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'annoyed' } } });

  d.pop(cRtp, at('rtp') + 0.06, end('rtp') + 0.2, 780, 365);
  d.pop(balPanel, at('balloons') + 0.05, end('balloons') + 0.2, 780, 385);
  d.pop(gasFormPanel, at('gasform') + 0.06, end('gasform') + 0.2, 780, 375);
  d.pop(caSteps, at('caco3') + 0.05, end('caco3') + 0.2, 780, 380);
  d.pop(methPanel, at('avoshort') + 0.05, end('liqtrap') + 0.3, 780, 385);

  return t => {
    d.upd(t);
    // Inflate 3 balloons smoothly to 24 dm³ line
    if (t >= at('balloons') && t <= end('balloons') + 0.3) {
      const inf = easeOut(clamp((t - at('balloons') - 0.15) / 1.8));
      const sc = lerp(0.32, 0.98, inf);
      balloons.forEach(({ orb, cx }, i) => {
        const bob = Math.sin(t * 2.4 + i * 1.4) * 3;
        tr(orb, cx, 18 + bob, sc);
      });
    }
    if (t >= at('caco3') && t <= end('caco3') + 0.3) {
      const f = clamp((t - at('caco3')) / Math.max(1, end('caco3') - at('caco3')));
      caSteps.step(1 + f * 4.5);
    }
    // Methane gas bar panel progression
    if (t >= at('avoshort')) {
      const onMeth = t >= at('methane') - 0.05;
      const onLiq = t >= at('liqtrap') - 0.05;
      cols.forEach((cg, i) => {
        const p = onMeth ? P(t, at('methane') + i * 0.22, 0.45, easeOut) : 0.2;
        const h = cg.maxH * cg.frac * p;
        attr(cg.bar, 'y', 58 - h);
        attr(cg.bar, 'height', h);
        op(cg, cg.isLiq ? (onLiq ? 1 : (onMeth ? 0.55 : 0.35)) : (onLiq ? 0.55 : 1));
      });
      op(methSub, onMeth ? P(t, mid('methane', 0.35), 0.3) : 0);
      op(liqWarn, onLiq ? P(t, at('liqtrap') + 0.1, 0.3) : 0);
      setText(methHead, onLiq ? 'STATE-SYMBOL TRAP — WATCH 2H₂O(l)!'
        : onMeth ? 'METHANE GAS VOLUMES — SKIP MOLES!'
        : "AVOGADRO'S LAW SHORTCUT — GASES ONLY!");
    }
  };
});
