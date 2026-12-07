/* Scene 3: Transpiration stream, stomata & wilting.
   Showpieces: (A) Animated Root-to-Stoma Transpiration Stream (Soil -> Root Hair Osmosis -> Cohesion/Adhesion Xylem
   Column -> Mesophyll Evaporation -> Stoma Diffusion), (B) Lower-Epidermis Stomata Density & Gas Trade-Off,
   (C) Guard Cell K+ Osmosis Mechanism (Turgid OPEN vs Flaccid CLOSED), (D) Wilting & Turgor Pressure Balance. */
scene('transpiration', S => {
  const { at, end } = S;
  const d = sci11Director(S);

  d.add('stage', sci11StageBg(d.bg));
  d.add('room', sci11Room(d.bg));
  d.who('rohan'); d.who('dr_patel'); d.who('cell'); d.who('joule');

  // 1. SHOWPIECE 3A: Animated Root-to-Stoma Transpiration Stream ('def'..'cohesion')
  const stPanel = G(d.fg);
  E('rect', { x: -355, y: -245, width: 710, height: 490, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.sky, 'stroke-width': 4 }, stPanel);
  T(stPanel, 0, -208, 'THE TRANSPIRATION STREAM — ROOT TO STOMA', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Vertical plant schematic on left half (x: -315..45)
  // Top leaf cutaway
  const gLeafTop = G(stPanel);
  E('path', { d: 'M-295,-118 Q-145,-185 28,-122 Q28,-38 -145,-40 Q-295,-44 -295,-118 Z', fill: '#14532D', stroke: '#4ADE80', 'stroke-width': 3 }, gLeafTop);
  // Spongy mesophyll cells inside leaf
  [[-222, -124], [-146, -130], [-66, -120], [-200, -76], [-72, -74]].forEach(([mx, my]) => {
    E('ellipse', { cx: mx, cy: my, rx: 28, ry: 16, fill: '#166534', stroke: '#86EFAC', 'stroke-width': 2 }, gLeafTop);
  });
  T(gLeafTop, -145, -96, 'Mesophyll air spaces', { size: 14, weight: 700, anchor: 'middle', fill: '#DCFCE7', font: FB });
  // Lower stoma opening at bottom right of leaf
  E('ellipse', { cx: -32, cy: -42, rx: 14, ry: 7, fill: '#0C1826', stroke: '#FFE45C', 'stroke-width': 2.5 }, gLeafTop);
  // Water vapour dots diffusing out of stoma
  const vapDots = [];
  for (let i = 0; i < 6; i++) {
    vapDots.push({ el: E('circle', { r: 5.5, fill: '#BAE6FD', opacity: 0.85 }, gLeafTop), ph: i / 6, dx: (i % 3 - 1) * 16 });
  }
  T(gLeafTop, -6, -12, 'H₂O vapour\ndiffuses out', { size: 14, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  // Stem xylem column (continuous vertical pipe!)
  const gXylCol = G(stPanel);
  E('rect', { x: -168, y: -56, width: 46, height: 178, fill: '#082F49', stroke: '#D97706', 'stroke-width': 4.5 }, gXylCol);
  // Continuous cohesive H2O beads linked by H-bonds rising smoothly
  const colDrops = [];
  for (let i = 0; i < 6; i++) {
    const cg = G(gXylCol);
    E('circle', { r: 9.5, fill: ball('#38BDF8', '#0284C7'), stroke: '#E0F2FE', 'stroke-width': 1.5 }, cg);
    const hb = E('line', { x1: 0, y1: 11, x2: 0, y2: 20, stroke: '#FFE45C', 'stroke-width': 2.5, 'stroke-dasharray': '3 3' }, cg);
    colDrops.push({ cg, hb, ph: i / 6 });
  }
  // Cohesion badge
  const cohBadge = chip(gXylCol, '30 m · ZERO PUMP!', { size: 13.5, fill: '#B45309', stroke: '#FFE45C', sw: 2 });
  tr(cohBadge, -256, 30);

  // Bottom soil + root hair
  const gSoilBot = G(stPanel);
  E('rect', { x: -315, y: 120, width: 335, height: 66, rx: 12, fill: '#2D1E12', stroke: '#785136', 'stroke-width': 2.5 }, gSoilBot);
  E('rect', { x: -178, y: 112, width: 66, height: 62, rx: 8, fill: '#14532D', stroke: '#4ADE80', 'stroke-width': 2.5 }, gSoilBot);
  E('ellipse', { cx: -214, cy: 146, rx: 38, ry: 12, fill: '#166534', stroke: '#4ADE80', 'stroke-width': 2.5 }, gSoilBot);
  arrow(gSoilBot, -296, 146, -254, 146, { color: '#38BDF8', width: 4, head: 9 });
  T(gSoilBot, -274, 174, 'Osmosis', { size: 14, weight: 800, anchor: 'middle', fill: '#7DD3FC', font: FB });
  T(gSoilBot, -145, 150, 'Root', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FFFFFF' });

  // Right-side 3-stage cause-and-effect chain cards
  const chainBoxes = [
    ['1. EVAPORATION + DIFFUSION', 'Water evaporates from moist mesophyll walls → vapour diffuses out stomata', '#FFE45C', -144],
    ['2. TRANSPIRATION STREAM', 'Lower leaf water potential pulls replacement water from xylem by osmosis', '#56D69B', -30],
    ['3. COHESION–TENSION', 'H-bonds stick H₂O together (cohesion) + xylem walls (adhesion) → tension pull!', '#38BDF8', 84],
  ].map(([hd, bd, col, yy]) => {
    const bg = G(stPanel);
    E('rect', { x: 46, y: yy, width: 288, height: 100, rx: 14, fill: 'rgba(15,23,42,0.92)', stroke: col, 'stroke-width': 2.8 }, bg);
    T(bg, 62, yy + 26, hd, { size: 15.5, weight: 800, fill: col });
    const wLines = sci11Wrap(bd, 14.2, 258, FB, 600);
    wLines.forEach((ln, k) => T(bg, 62, yy + 48 + k * 18.5, ln, { size: 14.2, weight: 600, fill: '#F8FAFC', font: FB }));
    return bg;
  });

  const stFoot = T(stPanel, 0, 218, '', { size: 18, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  // 2. Lower Epidermis Stomata Distribution Card ('lower')
  const lowCard = sci11Card(d.fg,
    '**WHY STOMATA SIT UNDERNEATH:**\n• Upper surface (direct sun): **~0 stomata / mm²** · Lower shaded surface: **~180 / mm²**\n• Shaded, cooler underside **reduces evaporation** & water loss!\n• **Trade-off:** stomata must open by day for **CO₂** intake → water vapour inevitably escapes',
    { w: 710, size: 23, tab: 'SHADED UNDERSIDE', tabCol: '#15803D', stroke: SCI11.emerald, boldFill: '#FFE45C' });

  // 3. SHOWPIECE 3B: Guard Cell K+ Osmosis Mechanism ('openstoma'..'closestoma')
  const gcPanel = G(d.fg);
  E('rect', { x: -355, y: -232, width: 710, height: 464, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.emerald, 'stroke-width': 4 }, gcPanel);
  T(gcPanel, 0, -190, 'GUARD CELLS — LIGHT OPEN vs DARK / DROUGHT CLOSED', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left: LIGHT OPEN
  const gOpen = G(gcPanel);
  E('rect', { x: -326, y: -154, width: 306, height: 324, rx: 16, fill: 'rgba(20,83,45,0.44)', stroke: '#56D69B', 'stroke-width': 3 }, gOpen);
  T(gOpen, -173, -120, 'LIGHT → STOMA OPEN', { size: 19.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const gcOL = E('path', { d: 'M-173,-82 C-230,-74 -238,16 -173,24 C-200,-4 -200,-54 -173,-82 Z', fill: '#22C55E', stroke: '#BBF7D0', 'stroke-width': 3.5 }, gOpen);
  const gcOR = E('path', { d: 'M-173,-82 C-116,-74 -108,16 -173,24 C-146,-4 -146,-54 -173,-82 Z', fill: '#22C55E', stroke: '#BBF7D0', 'stroke-width': 3.5 }, gOpen);
  arrow(gOpen, -288, -28, -228, -28, { color: '#38BDF8', width: 4, head: 10 });
  arrow(gOpen, -58, -28, -118, -28, { color: '#38BDF8', width: 4, head: 10 });
  T(gOpen, -264, -44, 'K⁺ + H₂O', { size: 14, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(gOpen, -173, -24, 'OPEN', { size: 16, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(gOpen, -173, 60, '1. Active **K⁺ uptake** (ATP)', { size: 16.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });
  T(gOpen, -173, 90, '2. **H₂O enters by osmosis**', { size: 16.5, weight: 700, anchor: 'middle', fill: '#BAE6FD', boldFill: '#FFFFFF', font: FB });
  T(gOpen, -173, 120, '3. **Turgid** → thick inner walls', { size: 16.5, weight: 700, anchor: 'middle', fill: '#DCFCE7', boldFill: '#56D69B', font: FB });
  T(gOpen, -173, 146, 'bow outward!', { size: 16.5, weight: 700, anchor: 'middle', fill: '#DCFCE7', font: FB });

  // Right: DARK / DROUGHT CLOSED
  const gClos = G(gcPanel);
  E('rect', { x: 20, y: -154, width: 306, height: 324, rx: 16, fill: 'rgba(127,29,29,0.3)', stroke: '#FB7185', 'stroke-width': 3 }, gClos);
  T(gClos, 173, -120, 'DARK / DRY → CLOSED', { size: 19.5, weight: 800, anchor: 'middle', fill: '#FDA4AF' });
  E('path', { d: 'M173,-82 C136,-68 136,12 173,24 C167,-4 167,-54 173,-82 Z', fill: '#15803D', stroke: '#86EFAC', 'stroke-width': 3 }, gClos);
  E('path', { d: 'M173,-82 C210,-68 210,12 173,24 C179,-4 179,-54 173,-82 Z', fill: '#15803D', stroke: '#86EFAC', 'stroke-width': 3 }, gClos);
  arrow(gClos, 126, -28, 66, -28, { color: '#FB7185', width: 4, head: 10 });
  arrow(gClos, 220, -28, 280, -28, { color: '#FB7185', width: 4, head: 10 });
  T(gClos, 173, 60, '1. **K⁺ exits** guard cells', { size: 16.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });
  T(gClos, 173, 90, '2. H₂O exits **passively (osmosis)**', { size: 16, weight: 700, anchor: 'middle', fill: '#FECDD3', boldFill: '#FFFFFF', font: FB });
  T(gClos, 173, 120, '3. **Flaccid** → pore closes', { size: 16.5, weight: 700, anchor: 'middle', fill: '#FECDD3', boldFill: '#FDA4AF', font: FB });
  T(gClos, 173, 148, '✗ NEVER "pumps water out"!', { size: 16, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  T(gcPanel, 0, 204, 'Closed stomata leave only tiny **cuticular transpiration** through the waxy cuticle', { size: 17.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', boldFill: '#FFE45C', font: FB });

  // 4. SHOWPIECE 3C: Wilting & Turgor Pressure Balance ('wilt')
  const wiltPanel = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.rose, 'stroke-width': 4 }, wiltPanel);
  T(wiltPanel, 0, -172, 'WILTING — WHEN WATER LOSS EXCEEDS WATER UPTAKE', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const mLoss = meter(wiltPanel, { w: 260, h: 28, color: '#FB7185', label: 'Transpiration (Loss)' }); tr(mLoss, -310, -86);
  const mGain = meter(wiltPanel, { w: 260, h: 28, color: '#38BDF8', label: 'Root Water Uptake' }); tr(mGain, -310, 6);
  T(wiltPanel, -180, 90, '**Loss > Uptake**\nCells lose **turgor pressure**\n& become **flaccid**!', { size: 19, weight: 700, anchor: 'middle', fill: '#FECDD3', boldFill: '#FFE45C', font: FB });
  // Drooping stem visual on right
  E('rect', { x: 40, y: -124, width: 274, height: 268, rx: 16, fill: 'rgba(15,23,42,0.88)', stroke: '#FB7185', 'stroke-width': 2.5 }, wiltPanel);
  const stemCurve = E('path', { d: 'M177,108 Q177,-20 177,-86', fill: 'none', stroke: '#4ADE80', 'stroke-width': 9, 'stroke-linecap': 'round' }, wiltPanel);
  const wiltLeafL = leaf(wiltPanel, 0.45, { color: '#4ADE80' });
  const wiltLeafR = leaf(wiltPanel, 0.45, { color: '#4ADE80' });
  E('rect', { x: 132, y: 102, width: 90, height: 32, rx: 6, fill: '#92400E', stroke: '#D97706', 'stroke-width': 2.5 }, wiltPanel);
  T(wiltPanel, 0, 182, 'Flaccid guard cells also **close stomata** automatically to limit further water loss!', { size: 18, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB });

  d.shot(0, { set: 'stage', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('stream') - 0.05, { set: 'stage', cast: { cell: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('cohesion') - 0.05, { set: 'stage', cast: { joule: { x: 205, y: 475, s: 0.96, mood: 'smug' } } })
    .shot(at('lower') - 0.05, { set: 'room', cast: { rohan: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('openstoma') - 0.05, { set: 'stage', cast: { cell: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('closestoma') - 0.05, { set: 'stage', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'deadpan' } } })
    .shot(at('wilt') - 0.05, { set: 'stage', cast: { rohan: { x: 205, y: 495, s: 0.95, mood: 'sad' } } });

  d.pop(stPanel, at('def') + 0.05, end('cohesion') + 0.2, 780, 385);
  d.pop(lowCard, at('lower') + 0.06, end('lower') + 0.2, 780, 370);
  d.pop(gcPanel, at('openstoma') + 0.05, end('closestoma') + 0.2, 780, 385);
  d.pop(wiltPanel, at('wilt') + 0.06, end('wilt') + 0.3, 780, 380);

  return t => {
    d.upd(t);
    if (t >= at('def') && t <= end('cohesion') + 0.3) {
      const sDef = t < at('stream') - 0.05;
      const sStr = t >= at('stream') - 0.05 && t < at('cohesion') - 0.05;
      const sCoh = t >= at('cohesion') - 0.05;
      op(chainBoxes[0], sDef ? 1 : 0.4);
      op(chainBoxes[1], sStr ? 1 : 0.4);
      op(chainBoxes[2], sCoh ? 1 : 0.4);
      op(cohBadge, sCoh ? 1 : 0.25);
      colDrops.forEach(cd => {
        const p = ((t * 0.4) + cd.ph) % 1;
        tr(cd.cg, -145, lerp(114, -46, p));
        op(cd.cg, Math.sin(p * Math.PI));
        op(cd.hb, sCoh ? 1 : 0.45);
      });
      vapDots.forEach(vd => {
        const p = ((t * 0.55) + vd.ph) % 1;
        attr(vd.el, 'cx', -32 + vd.dx * (0.4 + p));
        attr(vd.el, 'cy', lerp(-40, 26, p));
        op(vd.el, Math.sin(p * Math.PI) * (sDef ? 1 : 0.7));
      });
      if (sDef) setText(stFoot, 'Transpiration = evaporation from mesophyll + diffusion of H₂O vapour out stomata');
      else if (sStr) setText(stFoot, 'Continuous stream: Soil → Root hair → Cortex → Xylem → Mesophyll → Stomata');
      else setText(stFoot, 'Cohesion (H-bonds) + Adhesion (walls) transmit tension all the way down!');
    }
    if (t >= at('openstoma') && t <= end('closestoma') + 0.3) {
      const isClose = t >= at('closestoma') - 0.05;
      op(gOpen, isClose ? 0.38 : 1);
      op(gClos, isClose ? 1 : 0.38);
      const pulse = 1 + 0.03 * wave(t, 1.5);
      tr(gcOL, -173 * (1 - pulse), -28 * (1 - pulse), pulse);
      tr(gcOR, -173 * (1 - pulse), -28 * (1 - pulse), pulse);
    }
    if (t >= at('wilt') && t <= end('wilt') + 0.3) {
      const w = P(t, at('wilt') + 0.3, 2.2, ease);
      mLoss.set(lerp(0.45, 0.92, w));
      mGain.set(lerp(0.45, 0.28, w));
      const droopX = lerp(177, 250, w), droopY = lerp(-86, -12, w);
      attr(stemCurve, 'd', `M177,108 Q${lerp(177, 198, w).toFixed(1)},${lerp(-20, -56, w).toFixed(1)} ${droopX.toFixed(1)},${droopY.toFixed(1)}`);
      tr(wiltLeafR, droopX, droopY, 0.42, lerp(-20, 48, w));
      tr(wiltLeafL, droopX - 18, droopY + 18, 0.42, lerp(200, 132, w));
    }
  };
});
