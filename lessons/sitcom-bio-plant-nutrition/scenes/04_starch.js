/* Scene 4: Starch test & controlled investigations.
   Showpieces: (A) Animated 5-Step Starch-Test Water-Bath Safety Bench (beaker hot water bath + ethanol
   testTube decolourising leaf + bunsen switched OFF with red no-flame alert + white iodine tile turning
   blue-black vs orange-brown), (B) Three Controlled Investigations Triptych (Foil Tan-Line, Variegated Leaf,
   NaOH Sealed Flask). */
scene('starch', S => {
  const { at, end, mid } = S;
  const d = sci11Director(S);

  d.add('room', sci11Room(d.bg));
  d.add('stage', sci11StageBg(d.bg));
  d.who('rohan'); d.who('dr_patel'); d.who('cell'); d.who('mole'); d.who('joule');

  // 1. Destarching + Why Iodine card ('why')
  const cWhy = sci11Card(d.fg,
    '**STEP 1: DESTARCH BEFORE ANY EXPERIMENT!**\n• Keep plant in **complete darkness for 24–48 hours** so existing starch is used up\n• Then **hours of bright light**: any starch found was made in the test!\n• **Iodine** fits starch helical coils → **BLUE-BLACK** (no starch → **ORANGE-BROWN**)',
    { w: 710, size: 23, tab: 'STEP 1 · DESTARCH', tabCol: '#0F766E', stroke: SCI11.accent, boldFill: '#FFE45C' });

  // 2. SHOWPIECE 4A: Animated Water-Bath Safety Bench ('steps1' + 'safety' + 'steps2')
  const benchPanel = G(d.fg);
  E('rect', { x: -355, y: -238, width: 710, height: 476, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.gold, 'stroke-width': 4 }, benchPanel);
  T(benchPanel, 0, -196, 'TESTING A LEAF FOR STARCH — SAFE WATER BATH', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left side: Hot water bath beaker + ethanol test tube + Bunsen OFF
  const bathBk = beaker(benchPanel, 176, 170, { level: 0.72, liquid: 'rgba(56,189,248,0.34)' }); tr(bathBk, -206, 2);
  const ethTube = testTube(benchPanel, 54, 166, { level: 0.56, liquid: 'rgba(180,140,255,0.42)' }); tr(ethTube, -206, -24);
  // Leaf inside ethanol tube (turns from green to pale cream)
  const tubeLeaf = E('ellipse', { cx: -206, cy: 0, rx: 13, ry: 26, fill: '#22C55E', stroke: '#BBF7D0', 'stroke-width': 2 }, benchPanel);
  const steamW = heatWaves(benchPanel, { n: 3, h: 30, spacing: 24, color: '#BAE6FD', width: 3.5 }); tr(steamW, -206, -96);
  // Bunsen burner strictly OFF underneath + red safety badge
  const bns = bunsen(benchPanel, 0.60); tr(bns, -206, 168); bns.set('off');
  const offBadge = G(benchPanel);
  E('rect', { x: -306, y: 112, width: 200, height: 38, rx: 10, fill: '#7F1D1D', stroke: '#FF6B6B', 'stroke-width': 3 }, offBadge);
  T(offBadge, -206, 137, 'BUNSEN OFF! NO FLAME', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(benchPanel, -206, -158, 'Hot ethanol in\nwater bath', { size: 16.5, weight: 800, anchor: 'middle', fill: '#DDD6FE', lh: 19 });

  // Right side: Steps 2-5 checklist cleanly fitted inside right half (x: -76..336, width 412)
  const stList = G(benchPanel);
  const stepRows = [
    ['STEP 2', 'Boiling water (~30 s) → kills leaf', '#38BDF8'],
    ['STEP 3', 'Hot ethanol → removes chlorophyll', '#A78BFA'],
    ['SAFETY', 'FLAMMABLE! Bunsen OFF + water bath', '#FF6B6B'],
    ['STEP 4', 'Cold water rinse → softens leaf', '#56D69B'],
    ['STEP 5', 'Iodine: BLUE-BLACK / ORANGE-BROWN', '#FFE45C'],
  ].map(([tag, desc, col], i) => {
    const r = G(stList);
    const y = -132 + i * 62;
    E('rect', { x: -76, y: y - 24, width: 412, height: 50, rx: 12, fill: 'rgba(15,23,42,0.9)', stroke: col, 'stroke-width': 2.5 }, r);
    T(r, -62, y + 6, tag, { size: 15.5, weight: 800, fill: col });
    T(r, 12, y + 6, desc, { size: 15.5, weight: 700, fill: '#F8FAFC', font: FB });
    return r;
  });
  const benchFoot = T(benchPanel, 0, 206, '', { size: 17.5, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });

  // 3. SHOWPIECE 4B: Three Controlled Leaf Investigations ('foil', 'varieg', 'naoh')
  // Card 1: Foil Tan-Line ('foil')
  const foilPanel = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.sky, 'stroke-width': 4 }, foilPanel);
  T(foilPanel, 0, -178, 'CONTROLLED TEST 1: LIGHT IS NEEDED (FOIL TAN-LINE)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Big leaf with blue-black ends and orange-brown middle band
  const fLeaf = G(foilPanel); tr(fLeaf, -210, -24);
  E('path', { d: 'M0,0 C85,-105 320,-120 420,0 C320,120 85,105 0,0 Z', fill: '#1E1B4B', stroke: '#818CF8', 'stroke-width': 4 }, fLeaf);
  // Orange-brown covered strip in middle
  E('rect', { x: 155, y: -82, width: 108, height: 164, rx: 8, fill: '#C27803', stroke: '#FBBF24', 'stroke-width': 3 }, fLeaf);
  // Animated peeling opaque foil strip
  const foilStrip = G(fLeaf);
  E('rect', { x: 155, y: -86, width: 108, height: 172, rx: 6, fill: '#94A3B8', stroke: '#E2E8F0', 'stroke-width': 3 }, foilStrip);
  T(foilStrip, 209, 8, 'FOIL', { size: 24, weight: 800, anchor: 'middle', fill: '#1E293B' });
  T(foilPanel, -125, 118, 'Uncovered (control):\n**BLUE-BLACK** (starch)', { size: 19, weight: 700, anchor: 'middle', fill: '#C7D2FE', boldFill: '#818CF8', font: FB, lh: 25 });
  T(foilPanel, 145, 118, 'Foil-covered strip:\n**ORANGE-BROWN** (no starch)', { size: 19, weight: 700, anchor: 'middle', fill: '#FDE68A', boldFill: '#FBBF24', font: FB, lh: 25 });
  T(foilPanel, 0, 192, 'Proves **LIGHT** is needed for photosynthesis!', { size: 21, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  // Card 2: Variegated Leaf ('varieg')
  const varPanel = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.emerald, 'stroke-width': 4 }, varPanel);
  T(varPanel, 0, -178, 'CONTROLLED TEST 2: CHLOROPHYLL IS NEEDED', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Left: Before test (recorded pattern — green centre, white border)
  E('rect', { x: -322, y: -136, width: 280, height: 245, rx: 16, fill: 'rgba(15,23,42,0.9)', stroke: '#4ADE80', 'stroke-width': 2.5 }, varPanel);
  T(varPanel, -182, -102, '1. DRAW PATTERN FIRST', { size: 19, weight: 800, anchor: 'middle', fill: '#56D69B' });
  E('path', { d: 'M-282,-12 C-240,-76 -120,-84 -82,-12 C-120,60 -240,52 -282,-12 Z', fill: '#F8FAFC', stroke: '#CBD5E1', 'stroke-width': 3 }, varPanel);
  E('path', { d: 'M-252,-12 C-222,-52 -140,-56 -112,-12 C-140,32 -222,28 -252,-12 Z', fill: '#22C55E', stroke: '#15803D', 'stroke-width': 2.5 }, varPanel);
  T(varPanel, -182, 82, 'Green = chlorophyll · White = none', { size: 16.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  const vArr = arrow(varPanel, -34, -12, 34, -12, { color: '#FFE45C', width: 5, head: 13 });
  // Right: After iodine
  E('rect', { x: 42, y: -136, width: 280, height: 245, rx: 16, fill: 'rgba(15,23,42,0.9)', stroke: '#818CF8', 'stroke-width': 2.5 }, varPanel);
  T(varPanel, 182, -102, '2. AFTER IODINE TEST', { size: 19, weight: 800, anchor: 'middle', fill: '#A5B4FC' });
  E('path', { d: 'M82,-12 C124,-76 244,-84 282,-12 C244,60 124,52 82,-12 Z', fill: '#C27803', stroke: '#FBBF24', 'stroke-width': 3 }, varPanel);
  E('path', { d: 'M112,-12 C142,-52 224,-56 252,-12 C224,32 142,28 112,-12 Z', fill: '#1E1B4B', stroke: '#818CF8', 'stroke-width': 2.5 }, varPanel);
  T(varPanel, 182, 82, 'Only green turns BLUE-BLACK!', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(varPanel, 0, 174, 'Proves **CHLOROPHYLL** is required for photosynthesis!', { size: 21, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  // Card 3: NaOH Sealed Flask ('naoh')
  const naohPanel = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.violet, 'stroke-width': 4 }, naohPanel);
  T(naohPanel, 0, -178, 'CONTROLLED TEST 3: CARBON DIOXIDE IS NEEDED', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Left flask: NaOH absorbs CO2 -> orange-brown
  const fL = flask(naohPanel, 0.96, { level: 0.28, liquid: '#FB7185' }); tr(fL, -165, -2);
  E('ellipse', { cx: -165, cy: -38, rx: 20, ry: 10, fill: '#C27803', stroke: '#FBBF24', 'stroke-width': 2 }, naohPanel);
  T(naohPanel, -165, 118, '**NaOH** absorbs CO₂\nLeaf stays **ORANGE-BROWN**', { size: 18, weight: 700, anchor: 'middle', fill: '#FECDD3', boldFill: '#FFE45C', font: FB, lh: 24 });
  // Right flask: Control (water / NaHCO3) -> blue-black
  const fR = flask(naohPanel, 0.96, { level: 0.28, liquid: '#38BDF8' }); tr(fR, 165, -2);
  E('ellipse', { cx: 165, cy: -38, rx: 20, ry: 10, fill: '#1E1B4B', stroke: '#818CF8', 'stroke-width': 2 }, naohPanel);
  T(naohPanel, 165, 118, '**Control** (H₂O / NaHCO₃)\nLeaf turns **BLUE-BLACK**', { size: 18, weight: 700, anchor: 'middle', fill: '#BAE6FD', boldFill: '#56D69B', font: FB, lh: 24 });
  T(naohPanel, 0, 192, 'Rule: Destarch first · Change **ONE variable** at a time!', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  d.shot(0, { set: 'room', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('steps1') - 0.05, { set: 'stage', cast: { rohan: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('safety') - 0.05, { set: 'stage', cast: { joule: { x: 205, y: 475, s: 0.95, mood: 'annoyed' } } })
    .shot(at('steps2') - 0.05, { set: 'stage', cast: { cell: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('foil') - 0.05, { set: 'stage', cast: { rohan: { x: 205, y: 495, s: 0.95, mood: 'smug' } } })
    .shot(at('varieg') - 0.05, { set: 'stage', cast: { cell: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('naoh') - 0.05, { set: 'stage', cast: { mole: { x: 205, y: 475, s: 0.95, mood: 'happy' } } });

  d.pop(cWhy, at('why') + 0.06, end('why') + 0.2, 780, 375);
  d.pop(benchPanel, at('steps1') + 0.06, end('steps2') + 0.2, 780, 385);
  d.pop(foilPanel, at('foil') + 0.06, end('foil') + 0.2, 780, 385);
  d.pop(varPanel, at('varieg') + 0.06, end('varieg') + 0.2, 780, 385);
  d.pop(naohPanel, at('naoh') + 0.06, end('naoh') + 0.3, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('steps1') && t <= end('steps2') + 0.3) {
      steamW.upd(t);
      const onSafe = t >= at('safety') - 0.05 && t < at('steps2') - 0.05;
      const onS2 = t >= at('steps2') - 0.05;
      // Leaf bleaches from green -> pale cream during steps1..steps2
      const bleach = P(t, mid('steps1', 0.45), 1.8, ease);
      attr(tubeLeaf, 'fill', bleach > 0.6 ? '#FEF9C3' : '#22C55E');
      op(stepRows[0], 1);
      op(stepRows[1], P(t, mid('steps1', 0.45), 0.3, linear));
      op(stepRows[2], onSafe || onS2 ? 1 : 0.25);
      op(stepRows[3], onS2 ? 1 : 0.2);
      op(stepRows[4], onS2 ? P(t, mid('steps2', 0.35), 0.3, linear) : 0.2);
      op(offBadge, onSafe ? 0.75 + 0.25 * wave(t, 0.8) : 0.85);
      if (onSafe) setText(benchFoot, 'Ethanol is HIGHLY FLAMMABLE → Bunsen OFF, hot water bath ONLY!');
      else if (onS2) setText(benchFoot, 'Rinse in cold water → Iodine: BLUE-BLACK (starch) vs ORANGE-BROWN (none)');
      else setText(benchFoot, 'Boil 30 s to kill leaf → Hot ethanol dissolves green chlorophyll!');
    }
    if (t >= at('foil') && t <= end('foil') + 0.3) {
      const peel = P(t, mid('foil', 0.35), 0.9, easeOut);
      tr(foilStrip, 0, -peel * 115, 1, -peel * 10);
      op(foilStrip, 1 - peel * 0.85);
    }
    if (t >= at('varieg') && t <= end('varieg') + 0.3) {
      vArr.set(P(t, mid('varieg', 0.3), 0.5, easeOut));
    }
  };
});
