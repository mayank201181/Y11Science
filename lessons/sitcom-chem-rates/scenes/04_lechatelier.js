/* Scene 4: Le Chatelier's Principle.
   Definition -> SHOWPIECE 1: Temperature Rule + Live 2NO2(brown) ⇌ N2O4(colourless) Colour-Shifting Sealed Flask ->
   SHOWPIECE 2: Pressure Balance Scale (GASES ONLY: 2 mol → 1 mol right, vs H2 + I2 ⇌ 2HI 2 mol = 2 mol ZERO shift) ->
   Concentration Shift Compare -> SHOWPIECE 3: Catalyst ZERO-SHIFT Badge & Twin Speedometers. */
scene('lechatelier', S => {
  const { at, end, mid } = S;
  const d = sci11Director(S);

  d.add('stage', sci11StageBg(d.bg));
  d.who('rohan'); d.who('dr_patel'); d.who('mole'); d.who('joule');

  // 1. Definition ('principle')
  const cPrin = sci11Card(d.fg,
    "**LE CHATELIER'S PRINCIPLE:**\nIf a system at **dynamic equilibrium** is subjected to a change, the position of equilibrium shifts in the direction that **OPPOSES** that change!\n• Predict shifts for **Temperature**, **Pressure (gases)**, and **Concentration**!",
    { w: 715, size: 23.5, tab: "LE CHATELIER'S RULE", tabCol: '#0F766E', stroke: SCI11.accent, boldFill: '#FFE45C' });

  // 2. SHOWPIECE 1: Temperature Rule + Live 2NO2(brown) ⇌ N2O4(colourless) Flask ('temprule' & 'no2flask')
  const tPanel = G(d.fg);
  E('rect', { x: -358, y: -236, width: 716, height: 472, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: '#FF8A3D', 'stroke-width': 4 }, tPanel);
  const tTitle = T(tPanel, 0, -192, 'RULE 1: TEMPERATURE — OPPOSES HEATING OR COOLING!', { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Equation banner
  E('rect', { x: -328, y: -162, width: 656, height: 54, rx: 12, fill: 'rgba(15,23,42,0.9)', stroke: '#38BDF8', 'stroke-width': 2.5 }, tPanel);
  T(tPanel, 0, -128, '2NO₂(g, BROWN)   ⇌   N₂O₄(g, COLOURLESS)    ΔH = −58 kJ/mol (EXO)', { size: 16, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  // Left side: Cool vs Heat rule cards
  const boxCool = G(tPanel);
  E('rect', { x: -328, y: -90, width: 344, height: 108, rx: 14, fill: 'rgba(12,74,110,0.45)', stroke: '#38BDF8', 'stroke-width': 3 }, boxCool);
  T(boxCool, -156, -56, 'COOL IT DOWN (Temp ↓)', { size: 18.5, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(boxCool, -156, -24, 'Shifts EXOTHERMIC (Right →)\nto warm back up → more N₂O₄ → PALER!', { size: 16.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB, lh: 23 });
  const boxHeat = G(tPanel);
  E('rect', { x: -328, y: 34, width: 344, height: 108, rx: 14, fill: 'rgba(127,29,29,0.45)', stroke: '#FF6B6B', 'stroke-width': 3 }, boxHeat);
  T(boxHeat, -156, 68, 'HEAT IT UP (Temp ↑)', { size: 18.5, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(boxHeat, -156, 100, 'Shifts ENDOTHERMIC (← Left)\nto absorb heat → more NO₂ → DARKER!', { size: 16.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB, lh: 23 });
  // Right side: Sealed flask whose gas colour animates from medium brown -> PALE -> DARK BROWN!
  E('rect', { x: 34, y: -90, width: 294, height: 232, rx: 16, fill: 'rgba(15,23,42,0.88)', stroke: SCI11.gold, 'stroke-width': 3 }, tPanel);
  const flStateLbl = T(tPanel, 181, -58, 'SEALED FLASK', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('path', { d: 'M166,-44 L196,-44 L193,-24 L169,-24 Z', fill: '#94A3B8', stroke: '#0F172A', 'stroke-width': 2.5 }, tPanel);
  const gasFill = E('path', {
    d: 'M165,-24 L165,8 L108,104 Q104,116 116,116 L246,116 Q258,116 254,104 L197,8 L197,-24 Z',
    fill: '#92400E', opacity: 0.72, stroke: '#CFE7F5', 'stroke-width': 4, 'stroke-linejoin': 'round',
  }, tPanel);
  const flColBadge = chip(tPanel, 'MEDIUM BROWN', { size: 15, w: 236, fill: '#451A03', stroke: '#F59E0B', sw: 2, color: '#FFE45C' });
  tr(flColBadge, 181, 82);
  // Bottom summary bar
  E('rect', { x: -328, y: 160, width: 656, height: 56, rx: 13, fill: 'rgba(20,83,45,0.55)', stroke: '#56D69B', 'stroke-width': 2.5 }, tPanel);
  T(tPanel, 0, 195, 'Heat ↑ → favours ENDOTHERMIC  ·  Cool ↓ → favours EXOTHERMIC!', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });

  // 3. SHOWPIECE 2: Pressure Balance Scale (GASES ONLY!) ('pressrule' & 'equalmol')
  const pPanel = G(d.fg);
  E('rect', { x: -358, y: -236, width: 716, height: 472, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.sky, 'stroke-width': 4 }, pPanel);
  const pTitle = T(pPanel, 0, -192, 'RULE 2: PRESSURE (GASES ONLY!) — COUNT GAS MOLES!', { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const pEq = T(pPanel, 0, -148, '2NO₂(g)   ⇌   N₂O₄(g)', { size: 26, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  // Balance fulcrum + rotating beam
  E('polygon', { points: '0,92 -34,132 34,132', fill: '#475569', stroke: '#94A3B8', 'stroke-width': 3 }, pPanel);
  const beam = G(pPanel); tr(beam, 0, 92);
  E('rect', { x: -260, y: -8, width: 520, height: 16, rx: 8, fill: SCI11.gold, stroke: '#0F172A', 'stroke-width': 3 }, beam);
  // Left pan
  E('rect', { x: -292, y: -124, width: 210, height: 112, rx: 14, fill: 'rgba(127,29,29,0.5)', stroke: '#FF6B6B', 'stroke-width': 3 }, beam);
  const lPanTop = T(beam, -187, -80, 'LHS GAS MOLES', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  const lPanNum = T(beam, -187, -34, '2 mol GAS', { size: 27, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  // Right pan
  E('rect', { x: 82, y: -124, width: 210, height: 112, rx: 14, fill: 'rgba(20,83,45,0.5)', stroke: '#56D69B', 'stroke-width': 3 }, beam);
  const rPanTop = T(beam, 187, -80, 'RHS GAS MOLES', { size: 15.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const rPanNum = T(beam, 187, -34, '1 mol GAS', { size: 27, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  // Equal-moles badge (pops on 'equalmol')
  const eqMolBadge = chip(pPanel, '2 mol = 2 mol → ZERO PRESSURE SHIFT!', { size: 19, fill: '#713F12', stroke: '#FFE45C', sw: 3, color: '#FFE45C' });
  tr(eqMolBadge, 0, -90);
  // Bottom rule strip
  E('rect', { x: -328, y: 154, width: 656, height: 64, rx: 13, fill: 'rgba(15,23,42,0.92)', stroke: '#38BDF8', 'stroke-width': 2.5 }, pPanel);
  const pFoot1 = T(pPanel, 0, 182, 'High Pressure ↑ → shifts toward FEWER moles of GAS (Right: 2 → 1)!', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const pFoot2 = T(pPanel, 0, 206, 'Low Pressure ↓ → shifts toward MORE moles of gas · Count GASES ONLY!', { size: 16.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  // 4. Concentration shift compare ('concrule')
  const concComp = sci11Compare(d.fg,
    { title: 'ADD A SPECIES (+)', col: '#38BDF8', body: '• Equilibrium shifts **AWAY** from the added species to use it up!\n• Add **SCN⁻** to **Fe³⁺ + SCN⁻ ⇌ FeSCN²⁺** → shifts **RIGHT** → **deeper red**!' },
    { title: 'REMOVE A PRODUCT (−)', col: '#56D69B', body: '• Equilibrium shifts **TOWARD** the removed species to replace it!\n• Removing product continuously pulls equilibrium **RIGHT** (higher yield)!' },
    { w: 724 });

  // 5. SHOWPIECE 3: Catalyst ZERO-SHIFT Badge & Twin Speedometers ('catshift')
  const catEqPanel = G(d.fg);
  E('rect', { x: -358, y: -232, width: 716, height: 464, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: '#56D69B', 'stroke-width': 4 }, catEqPanel);
  T(catEqPanel, 0, -188, 'RULE 4: CATALYST AT EQUILIBRIUM — ZERO SHIFT!', { size: 21.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Twin speedometers (Forward & Reverse BOTH accelerate identically!)
  const makeDial = (cx, label, col) => {
    const dg = G(catEqPanel); tr(dg, cx, -74);
    E('path', { d: 'M-74,10 A74,74 0 1 1 74,10', fill: 'none', stroke: '#334155', 'stroke-width': 14, 'stroke-linecap': 'round' }, dg);
    E('path', { d: 'M-74,10 A74,74 0 1 1 74,10', fill: 'none', stroke: col, 'stroke-width': 9, 'stroke-linecap': 'round', opacity: 0.65 }, dg);
    const needle = E('line', { x1: 0, y1: 10, x2: 0, y2: -48, stroke: '#FFE45C', 'stroke-width': 5, 'stroke-linecap': 'round' }, dg);
    E('circle', { cx: 0, cy: 10, r: 8.5, fill: '#FFE45C' }, dg);
    T(dg, 0, 44, label, { size: 18, weight: 800, anchor: 'middle', fill: col });
    T(dg, 0, 68, 'BOOSTED EQUALLY!', { size: 15, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });
    return needle;
  };
  const nFwd = makeDial(-175, 'FORWARD RATE ↑', '#38BDF8');
  const nRev = makeDial(175, 'REVERSE RATE ↑', '#56D69B');
  T(catEqPanel, 0, -58, '=', { size: 50, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Zero-shift badge slamming in
  const zeroBadge = sci11Stamp(catEqPanel, 'ZERO SHIFT · SAME YIELD!', '#56D69B');
  tr(zeroBadge, 0, 102, 0.88);
  E('rect', { x: -328, y: 162, width: 656, height: 52, rx: 12, fill: 'rgba(20,83,45,0.55)', stroke: '#56D69B', 'stroke-width': 2.5 }, catEqPanel);
  T(catEqPanel, 0, 195, 'Reaches equilibrium FASTER · Position & % yield UNCHANGED!', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });

  d.shot(0, { set: 'stage', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('temprule') - 0.05, { set: 'stage', cast: { joule: { x: 205, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('no2flask') - 0.05, { set: 'stage', cast: { mole: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('pressrule') - 0.05, { set: 'stage', cast: { mole: { x: 205, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('equalmol') - 0.05, { set: 'stage', cast: { rohan: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('concrule') - 0.05, { conf: 'dr_patel', cast: { dr_patel: { x: 240, y: 455, s: 1.0, mood: 'happy' } } })
    .shot(at('catshift') - 0.05, { set: 'stage', cast: { joule: { x: 205, y: 470, s: 0.96, mood: 'smug' } } });

  d.shake(at('catshift') + 0.35, 8);

  d.pop(cPrin, at('principle') + 0.06, end('principle') + 0.12, 780, 365);
  d.pop(tPanel, at('temprule') + 0.05, end('no2flask') + 0.15, 780, 382);
  d.pop(pPanel, at('pressrule') + 0.05, end('equalmol') + 0.15, 780, 382);
  d.pop(concComp, at('concrule') + 0.06, end('concrule') + 0.12, 785, 375);
  d.pop(catEqPanel, at('catshift') + 0.05, end('catshift') + 0.2, 780, 380);

  return t => {
    d.upd(t);
    // Temperature flask colour shift
    if (t >= at('temprule') - 0.05 && t <= end('no2flask') + 0.25) {
      const onNo2 = t >= at('no2flask') - 0.05;
      const inHeat = onNo2 && t >= mid('no2flask', 0.68);
      const inCool = onNo2 && t >= mid('no2flask', 0.25) && !inHeat;
      if (inCool) {
        attr(gasFill, 'fill', '#FDE68A'); attr(gasFill, 'opacity', '0.32');
        setText(flStateLbl, 'COOLED → SHIFTS RIGHT!');
        setText(flColBadge.label, 'PALER (more N₂O₄!)');
        op(boxCool, 1); op(boxHeat, 0.45);
      } else if (inHeat) {
        attr(gasFill, 'fill', '#78350F'); attr(gasFill, 'opacity', '0.94');
        setText(flStateLbl, 'HEATED → SHIFTS LEFT!');
        setText(flColBadge.label, 'DARKER BROWN (NO₂!)');
        op(boxCool, 0.45); op(boxHeat, 1);
      } else {
        attr(gasFill, 'fill', '#B45309'); attr(gasFill, 'opacity', '0.68');
        setText(flStateLbl, 'SEALED FLASK (EQUILIBRIUM)');
        setText(flColBadge.label, '2NO₂ ⇌ N₂O₄');
        op(boxCool, 1); op(boxHeat, 1);
      }
      setText(tTitle, onNo2 ? 'SEALED FLASK PROOF: 2NO₂(BROWN) ⇌ N₂O₄(COLOURLESS)' : 'RULE 1: TEMPERATURE — OPPOSES HEATING OR COOLING!');
    }
    // Pressure balance scale
    if (t >= at('pressrule') - 0.05 && t <= end('equalmol') + 0.25) {
      const isEq = t >= at('equalmol') - 0.05;
      const ang = isEq ? 0 : 10 * P(t, at('pressrule') + 0.4, 0.8, easeOut);
      tr(beam, 0, 92, 1, ang);
      setText(pTitle, isEq ? 'EQUAL GAS MOLES → ZERO PRESSURE SHIFT!' : 'RULE 2: PRESSURE (GASES ONLY!) — COUNT GAS MOLES!');
      setText(pEq, isEq ? 'H₂(g)  +  I₂(g)   ⇌   2HI(g)' : '2NO₂(g)   ⇌   N₂O₄(g)');
      setText(lPanNum, isEq ? '1 + 1 = 2 mol' : '2 mol GAS');
      setText(rPanNum, isEq ? '2 mol GAS' : '1 mol GAS');
      op(eqMolBadge, isEq ? P(t, at('equalmol') + 0.35, 0.35, pop) : 0);
      setText(pFoot1, isEq
        ? 'LHS = 2 mol gas  ·  RHS = 2 mol gas  →  Pressure favours NEITHER side!'
        : 'High Pressure ↑ → shifts toward FEWER moles of GAS (Right: 2 → 1)!');
      setText(pFoot2, isEq
        ? 'Result: changing pressure causes NO shift in equilibrium position!'
        : 'Low Pressure ↓ → shifts toward MORE moles of gas · Count GASES ONLY!');
    }
    // Catalyst twin speedometers + zero-shift stamp
    if (t >= at('catshift') - 0.05 && t <= end('catshift') + 0.25) {
      const pRev = P(t, at('catshift') + 0.15, 0.9, easeOut);
      const deg = lerp(-75, 68, pRev);
      nFwd.setAttribute('transform', `rotate(${deg.toFixed(1)} 0 10)`);
      nRev.setAttribute('transform', `rotate(${deg.toFixed(1)} 0 10)`);
      zeroBadge.set(P(t, at('catshift') + 0.35, 0.35, linear));
    }
  };
});
