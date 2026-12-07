/* Scene 4: Plant gas exchange (24/7 respiration vs daylight photosynthesis, leaf stomata/guard cells),
   Showpiece 1: 3-Condition Light-Intensity Net Leaf Exchange Diagram,
   Showpiece 2: Bespoke 4-Tube Hydrogencarbonate Indicator Practical (Purple / Yellow / Orange-Red / Control),
   and Dim-Light Net O2 Arithmetic Check (4 - 6 = -2). */
scene('plants', S => {
  const { at, end } = S;
  const d = sci11Director(S);

  d.add('room', sci11Room(d.bg));
  d.add('stage', sci11StageBg(d.bg));
  d.who('rohan'); d.who('dr_patel'); d.who('cell'); d.who('mole'); d.who('joule');

  // 1. 24/7 Respiration vs Daylight Photosynthesis ('always')
  const alwG = G(d.fg);
  E('rect', { x: -360, y: -235, width: 720, height: 470, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.emerald, 'stroke-width': 4 }, alwG);
  T(alwG, 0, -194, 'PLANTS RESPIRE 24/7 — DAY AND NIGHT!', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left: Respiration (24/7)
  E('rect', { x: -330, y: -146, width: 312, height: 248, rx: 16, fill: 'rgba(136,19,55,0.3)', stroke: '#FB7185', 'stroke-width': 3 }, alwG);
  T(alwG, -174, -110, 'RESPIRATION (ALWAYS ON)', { size: 18, weight: 800, anchor: 'middle', fill: '#FDA4AF' });
  const aMito = mitochondrion(alwG, 118, 52, { glow: true }); tr(aMito, -174, -44);
  T(alwG, -174, 24, 'Uses **O₂**  ·  Releases **CO₂**', { size: 17.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });
  T(alwG, -174, 62, 'Runs **24 hours a day** in every\nliving plant cell for ATP!', { size: 16, weight: 700, anchor: 'middle', fill: '#FECDD3', boldFill: '#FFE45C', font: FB, lh: 22 });

  // Right: Photosynthesis (Light only)
  E('rect', { x: 18, y: -146, width: 312, height: 248, rx: 16, fill: 'rgba(20,83,45,0.34)', stroke: '#56D69B', 'stroke-width': 3 }, alwG);
  T(alwG, 174, -110, 'PHOTOSYNTHESIS (IN LIGHT)', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const aChlor = chloroplast(alwG, 118, 52); tr(aChlor, 174, -44);
  T(alwG, 174, 24, 'Uses **CO₂**  ·  Releases **O₂**', { size: 17.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });
  T(alwG, 174, 62, 'Runs **ONLY in light** — opposes\nrespiration for gas balance!', { size: 16, weight: 700, anchor: 'middle', fill: '#BBF7D0', boldFill: '#FFE45C', font: FB, lh: 22 });

  E('rect', { x: -330, y: 120, width: 660, height: 92, rx: 14, fill: 'rgba(153,27,27,0.45)', stroke: '#FFE45C', 'stroke-width': 2.5 }, alwG);
  T(alwG, 0, 156, 'NEVER write "plants only respire at night"!', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(alwG, 0, 190, 'What flips between day and night is the NET gas exchange balance!', { size: 16.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });

  // 2. Leaf Cross-Section: Cuticle, Spongy Mesophyll, Guard Cells & Stoma ('stomata')
  const stoG = G(d.fg);
  E('rect', { x: -360, y: -235, width: 720, height: 470, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.accent, 'stroke-width': 4 }, stoG);
  T(stoG, 0, -194, 'HOW GASES CROSS A LEAF — STOMATA & GUARD CELLS', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Waxy cuticle top bar
  E('rect', { x: -310, y: -152, width: 620, height: 20, rx: 6, fill: '#F5B731', opacity: 0.85 }, stoG);
  T(stoG, 0, -137, 'Waxy Cuticle (almost impermeable to gas)', { size: 14, weight: 800, anchor: 'middle', fill: '#0F172A', font: FB });

  // Spongy mesophyll zone with irregular green cells + air spaces
  E('rect', { x: -310, y: -126, width: 620, height: 142, rx: 10, fill: 'rgba(20,83,45,0.28)', stroke: '#56D69B', 'stroke-width': 2 }, stoG);
  [[-240, -84], [-130, -96], [-18, -72], [96, -98], [216, -78], [-190, -24], [-64, -20], [64, -22], [190, -26]].forEach(([x, y]) => {
    E('ellipse', { cx: x, cy: y, rx: 32, ry: 20, fill: ball('#4ADE80', '#166534'), stroke: '#86EFAC', 'stroke-width': 1.5 }, stoG);
  });
  E('rect', { x: -272, y: -70, width: 544, height: 34, rx: 10, fill: 'rgba(12,24,38,0.88)', stroke: '#56D69B', 'stroke-width': 1.5 }, stoG);
  T(stoG, 0, -47, 'Spongy Mesophyll: large moist air spaces for fast diffusion!', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  // Lower epidermis + Guard Cells framing open stoma pore
  E('rect', { x: -310, y: 22, width: 228, height: 34, rx: 6, fill: '#15803D', stroke: '#86EFAC', 'stroke-width': 2 }, stoG);
  E('rect', { x: 82, y: 22, width: 228, height: 34, rx: 6, fill: '#15803D', stroke: '#86EFAC', 'stroke-width': 2 }, stoG);
  const gcL = E('ellipse', { cx: -52, cy: 39, rx: 28, ry: 18, fill: '#22C55E', stroke: '#FFE45C', 'stroke-width': 3 }, stoG);
  const gcR = E('ellipse', { cx: 52, cy: 39, rx: 28, ry: 18, fill: '#22C55E', stroke: '#FFE45C', 'stroke-width': 3 }, stoG);
  T(stoG, 0, 44, 'STOMA', { size: 14, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  arrow(stoG, -10, 92, -10, 10, { color: '#F5B731', width: 4, head: 10 });
  arrow(stoG, 10, 10, 10, 92, { color: '#38BDF8', width: 4, head: 10 });
  T(stoG, -206, 86, 'Lower epidermis\n(cooler & shaded)', { size: 15, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB, lh: 20 });
  T(stoG, 206, 86, 'Guard cells open\n& close the stoma', { size: 15, weight: 700, anchor: 'middle', fill: '#FEF3C7', font: FB, lh: 20 });

  E('rect', { x: -310, y: 132, width: 620, height: 76, rx: 14, fill: 'rgba(30,41,59,0.92)', stroke: '#38BDF8', 'stroke-width': 2.5 }, stoG);
  T(stoG, 0, 162, 'Why mostly on the LOWER epidermis?', { size: 17.5, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(stoG, 0, 192, 'Cooler & shaded underside reduces water loss while allowing gas exchange!', { size: 15.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });

  // 3. SHOWPIECE 1: 3-Condition Light-Intensity Net Leaf Exchange ('three')
  const regG = G(d.fg);
  E('rect', { x: -360, y: -235, width: 720, height: 470, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.gold, 'stroke-width': 4 }, regG);
  T(regG, 0, -194, 'NET LEAF GAS EXCHANGE AT THREE LIGHT LEVELS', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const regSpecs = [
    { cx: -228, col: '#94A3B8', bg: 'rgba(30,41,59,0.85)', title: '1. DARKNESS', tag: 'Respiration ONLY', l1: 'Net O₂ IN', l2: 'Net CO₂ OUT', c1: '#56D69B', c2: '#F5B731' },
    { cx: 0,    col: '#F5B731', bg: 'rgba(120,53,15,0.34)', title: '2. COMP. POINT', tag: 'PS Rate = Resp Rate', l1: 'ZERO NET', l2: 'GAS EXCHANGE!', c1: '#FFE45C', c2: '#FFE45C' },
    { cx: 228,  col: '#56D69B', bg: 'rgba(20,83,45,0.34)', title: '3. BRIGHT LIGHT', tag: 'PS > Respiration', l1: 'Net CO₂ IN', l2: 'Net O₂ OUT', c1: '#F5B731', c2: '#56D69B' },
  ];
  const regCards = regSpecs.map((r, i) => {
    const cg = G(regG);
    E('rect', { x: r.cx - 104, y: -152, width: 208, height: 344, rx: 16, fill: r.bg, stroke: r.col, 'stroke-width': 3 }, cg);
    T(cg, r.cx, -118, r.title, { size: 17.5, weight: 800, anchor: 'middle', fill: r.col });
    const lf = leaf(cg, 0.56); tr(lf, r.cx - 58, -22);
    if (i === 0) E('circle', { cx: r.cx + 58, cy: -74, r: 18, fill: '#E2E8F0', stroke: '#94A3B8', 'stroke-width': 2 }, cg);
    if (i === 2) { const sn = sun(cg, 18); tr(sn, r.cx + 58, -74); cg.sun = sn; }
    T(cg, r.cx, 54, r.tag, { size: 15.5, weight: 800, anchor: 'middle', fill: '#E2E8F0', font: FB });
    E('rect', { x: r.cx - 88, y: 74, width: 176, height: 92, rx: 12, fill: 'rgba(15,23,42,0.85)', stroke: r.col, 'stroke-width': 2 }, cg);
    T(cg, r.cx, 110, r.l1, { size: 18, weight: 800, anchor: 'middle', fill: r.c1 });
    T(cg, r.cx, 144, r.l2, { size: 18, weight: 800, anchor: 'middle', fill: r.c2 });
    return cg;
  });

  // 4. SHOWPIECE 2: 4-Tube Hydrogencarbonate Indicator Practical ('indicol' + 'tubes')
  const indG = G(d.fg);
  E('rect', { x: -360, y: -235, width: 720, height: 470, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.violet, 'stroke-width': 4 }, indG);
  const indTitle = T(indG, 0, -196, 'HYDROGENCARBONATE INDICATOR — CO₂ COLOUR KEY', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Colour key bar across top
  [
    [-228, '#9333EA', '#E9D5FF', 'PURPLE', 'Low CO₂ (alkaline)'],
    [0,    '#EA580C', '#FFEDD5', 'ORANGE-RED', 'Atmospheric CO₂'],
    [228,  '#EAB308', '#FEF9C3', 'YELLOW', 'High CO₂ (acidic)'],
  ].forEach(([cx, fill, txt, name, desc]) => {
    E('rect', { x: cx - 102, y: -162, width: 204, height: 64, rx: 12, fill, stroke: '#F8FAFC', 'stroke-width': 2 }, indG);
    T(indG, cx, -132, name, { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(indG, cx, -108, desc, { size: 14, weight: 700, anchor: 'middle', fill: txt, font: FB });
  });

  // 4 Sealed pondweed tubes
  const tubeDefs = [
    { cx: -246, lbl: 'BRIGHT LIGHT', sub: 'Net CO₂ in\n→ PURPLE', col: '#9333EA', hasPlant: true, foil: false },
    { cx: -82,  lbl: 'DARK (FOIL)',  sub: 'Resp. only\n→ YELLOW', col: '#EAB308', hasPlant: true, foil: true },
    { cx: 82,   lbl: 'DIM (COMP.)',  sub: 'PS = Resp\n→ ORANGE-RED', col: '#EA580C', hasPlant: true, foil: false },
    { cx: 246,  lbl: 'NO PLANT',     sub: 'Control\n→ ORANGE-RED', col: '#EA580C', hasPlant: false, foil: false },
  ];
  const tubes = tubeDefs.map(td => {
    const tg = G(indG);
    const tt = testTube(tg, 56, 174, { level: 0.72, liquid: '#EA580C', opacity: 0.9 }); tr(tt, td.cx, 16);
    if (td.hasPlant) {
      // Pondweed green sprig inside tube
      E('path', { d: `M${td.cx},82 L${td.cx},10 M${td.cx},64 L${td.cx - 14},50 M${td.cx},64 L${td.cx + 14},50 M${td.cx},42 L${td.cx - 14},28 M${td.cx},42 L${td.cx + 14},28`, fill: 'none', stroke: '#4ADE80', 'stroke-width': 3.5, 'stroke-linecap': 'round' }, tg);
    }
    if (td.foil) {
      E('rect', { x: td.cx - 32, y: -38, width: 64, height: 42, rx: 4, fill: 'rgba(148,163,184,0.55)', stroke: '#E2E8F0', 'stroke-width': 2 }, tg);
      T(tg, td.cx, -12, 'FOIL', { size: 13, weight: 800, anchor: 'middle', fill: '#0F172A' });
    }
    // Rubber bung at top
    E('rect', { x: td.cx - 26, y: -82, width: 52, height: 14, rx: 4, fill: '#475569', stroke: '#CBD5E1', 'stroke-width': 1.5 }, tg);
    T(tg, td.cx, 128, td.lbl, { size: 15, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    T(tg, td.cx, 154, td.sub, { size: 14.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB, lh: 20 });
    return { tg, tt, col: td.col };
  });

  // 5. Dim-Light Net O2 Arithmetic Card ('mathnet')
  const mthG = sci11Steps(d.fg, 'DIM-LIGHT NET GAS EXCHANGE MATHS', [
    ['1. PHOTO.',  'Photosynthesis produces **+4 units O₂ / min**'],
    ['2. RESP.',   'Respiration uses **−6 units O₂ / min** (always on!)'],
    ['3. NET O₂',  'Balance: **4 − 6 = −2 units O₂ / min**'],
    ['4. RESULT',  'Negative = **NET UPTAKE of 2 units O₂ / min**!'],
  ], { w: 720, stroke: SCI11.gold });

  d.shot(0, { set: 'stage', cast: { cell: { x: 205, y: 475, s: 0.96, mood: 'annoyed' } } })
    .shot(at('stomata') - 0.05, { set: 'stage', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('three') - 0.05, { set: 'stage', cast: { joule: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('indicol') - 0.05, { set: 'stage', cast: { mole: { x: 205, y: 475, s: 0.95, mood: 'happy' } } })
    .shot(at('tubes') - 0.05, { set: 'stage', cast: { rohan: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('mathnet') - 0.05, { set: 'stage', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'smug' } } });

  d.pop(alwG, at('always') + 0.05, end('always') + 0.2, 785, 385);
  d.pop(stoG, at('stomata') + 0.05, end('stomata') + 0.2, 785, 385);
  d.pop(regG, at('three') + 0.05, end('three') + 0.2, 785, 385);
  d.pop(indG, at('indicol') + 0.05, end('tubes') + 0.2, 785, 385);
  d.pop(mthG, at('mathnet') + 0.05, end('mathnet') + 0.3, 785, 380);

  return t => {
    d.upd(t);
    if (t >= at('always') && t <= end('always') + 0.25) aMito.upd(t);
    if (t >= at('stomata') && t <= end('stomata') + 0.25) {
      const gap = 46 + 8 * wave(t, 2.4);
      attr(gcL, 'cx', -gap); attr(gcR, 'cx', gap);
    }
    if (t >= at('three') && t <= end('three') + 0.25) {
      const f = clamp((t - at('three')) / Math.max(0.5, end('three') - at('three')));
      regCards.forEach((c, i) => {
        op(c, P(f, i * 0.26, 0.22, pop));
        if (c.sun) c.sun.upd(t);
      });
    }
    if (t >= at('indicol') && t <= end('tubes') + 0.3) {
      const onTubes = t >= at('tubes') - 0.05;
      setText(indTitle, onTubes ? '4 SEALED PONDWEED TUBES — PREDICT EVERY COLOUR!' : 'HYDROGENCARBONATE INDICATOR — CO₂ COLOUR KEY');
      const f = onTubes ? clamp((t - at('tubes')) / Math.max(0.5, end('tubes') - at('tubes'))) : 0;
      tubes.forEach(({ tg, tt, col }, i) => {
        op(tg, onTubes ? P(f, i * 0.2, 0.22, pop) : 0.28);
        tt.set(0.72, onTubes && f > i * 0.2 + 0.08 ? col : '#EA580C');
      });
    }
    if (t >= at('mathnet') && t <= end('mathnet') + 0.35) {
      const f = clamp((t - at('mathnet')) / Math.max(0.5, end('mathnet') - at('mathnet')));
      mthG.step(1 + f * 3.5);
    }
  };
});
