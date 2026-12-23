/* Scene 4: Practicals — iodine tile & catalase rate. Iodine colourimetric test panel, SHOWPIECE Animated
   Water-Bath + 6-Well Spotting-Tile Practical (blue-black -> stays orange-brown), Fair-Test Variables,
   Rate ∝ 1/t worked calc (50 s vs 25 s = 2x faster), Y-Axis Rate vs Time trap, SHOWPIECE Catalase
   Gas-Syringe Rig (2H2O2 -> 2H2O + O2), Volume/Time calc (36 cm3 / 30 s = 1.2 cm3/s), and Substrate Run-Out curve. */
scene('practical', S => {
  const { at, end, mid } = S;
  const d = sci11Director(S);

  d.add('room', sci11Room(d.bg));
  d.add('stage', sci11StageBg(d.bg));
  d.who('rohan'); d.who('dr_patel'); d.who('cell'); d.who('mole'); d.who('joule');

  // 1. Iodine Starch Test Panel
  const gIod = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.gold, 'stroke-width': 4 }, gIod);
  T(gIod, 0, -168, 'THE IODINE TEST DETECTS STARCH (NOT AMYLASE!)', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Left well: Starch Present -> Blue-Black
  E('rect', { x: -320, y: -125, width: 300, height: 245, rx: 18, fill: 'rgba(255,255,255,0.05)', stroke: '#60A5FA', 'stroke-width': 3 }, gIod);
  E('circle', { cx: -170, cy: -42, r: 48, fill: '#1E1B4B', stroke: '#93C5FD', 'stroke-width': 4 }, gIod);
  T(gIod, -170, -35, 'BLUE-BLACK', { size: 15, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(gIod, -170, 38, 'STARCH PRESENT', { size: 21, weight: 800, anchor: 'middle', fill: '#93C5FD' });
  T(gIod, -170, 74, 'Iodine traps inside\nhelical starch coils', { size: 18, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB, lh: 24 });
  // Right well: Starch Gone -> Stays Orange-Brown
  E('rect', { x: 20, y: -125, width: 300, height: 245, rx: 18, fill: 'rgba(255,255,255,0.05)', stroke: '#F59E0B', 'stroke-width': 3 }, gIod);
  E('circle', { cx: 170, cy: -42, r: 48, fill: '#B45309', stroke: '#FCD34D', 'stroke-width': 4 }, gIod);
  T(gIod, 170, -48, 'ORANGE-\nBROWN', { size: 14, weight: 800, anchor: 'middle', fill: '#FFFFFF', lh: 18 });
  T(gIod, 170, 38, 'STARCH GONE!', { size: 21, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(gIod, 170, 74, 'All starch digested\ninto **maltose**!', { size: 18, weight: 700, anchor: 'middle', fill: '#E2E8F0', boldFill: '#FFE45C', font: FB, lh: 24 });
  T(gIod, 0, 168, 'Endpoint = time taken until iodine **STAYS ORANGE-BROWN**!', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C', boldFill: '#56D69B', font: FB });

  // 2. SHOWPIECE: Animated Water-Bath + 6-Well Spotting-Tile Practical Rig
  const gTile = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.accent, 'stroke-width': 4 }, gTile);
  T(gTile, 0, -184, 'PRACTICAL 1: WATER BATH + SPOTTING-TILE TIMER', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left: Water bath beaker + test tube
  const wb = beaker(gTile, 165, 175, { level: 0.72, liquid: '#38BDF8', opacity: 0.45 }); tr(wb, -225, 12);
  const tt = testTube(gTile, 44, 155, { level: 0.65, liquid: '#FDE68A', opacity: 0.85 }); tr(tt, -225, -18);
  T(gTile, -225, 134, 'Water bath (37 °C)\nAmylase, starch apart\n5 min, THEN mix', { size: 17, weight: 800, anchor: 'middle', fill: '#99F6E4', font: FB, lh: 21 });

  // Right: White porcelain spotting tile with 6 wells (2 rows x 3 cols)
  E('rect', { x: -85, y: -115, width: 410, height: 250, rx: 18, fill: '#E2E8F0', stroke: '#94A3B8', 'stroke-width': 4 }, gTile);
  T(gTile, 120, -126, 'SPOTTING TILE (1 drop every 30 s)', { size: 18, weight: 800, anchor: 'middle', fill: '#CBD5E1' });
  const wellData = [
    [0, -15, -52, '0 s', '#1E1B4B'],
    [1, 120, -52, '30 s', '#1E1B4B'],
    [2, 255, -52, '60 s', '#1E1B4B'],
    [3, -15, 62, '90 s', '#312E81'],
    [4, 120, 62, '120 s', '#6B21A8'],
    [5, 255, 62, '150 s', '#D97706'],
  ];
  const wells = wellData.map(([idx, wx, wy, lbl, col]) => {
    E('circle', { cx: wx, cy: wy, r: 34, fill: '#CBD5E1', stroke: '#64748B', 'stroke-width': 2.5 }, gTile);
    const drop = E('circle', { cx: wx, cy: wy, r: 27, fill: '#D97706' }, gTile);
    T(gTile, wx, wy + 52, lbl, { size: 17, weight: 800, anchor: 'middle', fill: '#0F172A' });
    return { drop, wx, wy, col, idx };
  });
  // Green endpoint ring on well 5 (150 s)
  const endRing = E('circle', { cx: 255, cy: 62, r: 38, fill: 'none', stroke: '#22C55E', 'stroke-width': 5 }, gTile);
  const endTag = chip(gTile, '150 s: STAYS ORANGE-BROWN ✓', { size: 19, fill: '#14532D', stroke: '#56D69B', sw: 2.5, color: '#FFFFFF' });
  tr(endTag, 120, 178);
  // Pipette tip moving across wells
  const pip = G(gTile);
  E('path', { d: 'M-8,-48 L8,-48 L4,-6 L0,4 L-4,-6 Z', fill: '#94A3B8', stroke: '#0F172A', 'stroke-width': 2 }, pip);
  E('circle', { cx: 0, cy: -52, r: 10, fill: '#F59E0B', stroke: '#0F172A', 'stroke-width': 2 }, pip);

  // 3. Fair-test Variables & Reliability Steps
  const sVars = sci11Steps(d.fg, 'FAIR-TEST VARIABLES & RELIABILITY', [
    ['INDEP (IV)', 'Change **ONE**: temp OR buffer pH (4,6,7,8,10)'],
    ['DEP (DV)', 'Measure **time** for iodine to stay orange-brown'],
    ['CONTROLS', 'Same **volumes, concentrations**, temp / pH'],
    ['RELIABLE', 'Repeat **≥ 3 times** & calculate a **mean**'],
  ], { w: 730, stroke: SCI11.emerald });

  // 4. Rate Calculation 1 (rate ∝ 1/time)
  const sRate1 = sci11Steps(d.fg, 'WORKED EXAMPLE 1: RATE ∝ 1 ÷ TIME', [
    ['AT 30 °C', 'Time = **50 s**  →  1 ÷ 50 = **0.02 s⁻¹**'],
    ['AT 40 °C', 'Time = **25 s**  →  1 ÷ 25 = **0.04 s⁻¹**'],
    ['COMPARE', '50 ÷ 25 = **2**  →  **TWICE AS FAST at 40 °C!**'],
    ['RULE', '**Shorter time = FASTER rate!**'],
  ], { w: 730, stroke: SCI11.gold });

  // 5. Y-Axis Check (Rate vs Time Taken)
  const gYAxis = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.rose, 'stroke-width': 4 }, gYAxis);
  T(gYAxis, 0, -168, 'CHECK THE Y-AXIS! RATE vs TIME TAKEN', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Left: Rate (Bell peaks UP)
  const gYL = G(gYAxis); tr(gYL, -172, 14);
  E('rect', { x: -155, y: -145, width: 310, height: 290, rx: 16, fill: 'rgba(56,189,248,0.1)', stroke: '#38BDF8', 'stroke-width': 3 }, gYL);
  T(gYL, 0, -110, 'Y-Axis = RATE', { size: 21, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  E('line', { x1: -115, y1: 68, x2: 120, y2: 68, stroke: '#94A3B8', 'stroke-width': 2.5 }, gYL);
  E('line', { x1: -115, y1: 68, x2: -115, y2: -78, stroke: '#94A3B8', 'stroke-width': 2.5 }, gYL);
  E('path', { d: 'M-110,62 C-65,44 -25,-60 12,-66 C45,-66 80,25 112,62', fill: 'none', stroke: '#38BDF8', 'stroke-width': 5 }, gYL);
  E('circle', { cx: 12, cy: -66, r: 7, fill: '#FFE45C' }, gYL);
  T(gYL, 0, 108, 'Optimum = **HIGHEST PEAK**', { size: 19, weight: 800, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });
  // Right: Time Taken (U dips DOWN)
  const gYR = G(gYAxis); tr(gYR, 172, 14);
  E('rect', { x: -155, y: -145, width: 310, height: 290, rx: 16, fill: 'rgba(240,106,138,0.1)', stroke: '#F06A8A', 'stroke-width': 3 }, gYR);
  T(gYR, 0, -110, 'Y-Axis = TIME TAKEN (s)', { size: 21, weight: 800, anchor: 'middle', fill: '#F06A8A' });
  E('line', { x1: -115, y1: 68, x2: 120, y2: 68, stroke: '#94A3B8', 'stroke-width': 2.5 }, gYR);
  E('line', { x1: -115, y1: 68, x2: -115, y2: -78, stroke: '#94A3B8', 'stroke-width': 2.5 }, gYR);
  E('path', { d: 'M-110,-62 C-65,-42 -25,44 12,50 C45,50 80,-25 112,-62', fill: 'none', stroke: '#F06A8A', 'stroke-width': 5 }, gYR);
  E('circle', { cx: 12, cy: 50, r: 7, fill: '#FFE45C' }, gYR);
  T(gYR, 0, 108, 'Optimum = **LOWEST TROUGH**', { size: 19, weight: 800, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });

  // 6. SHOWPIECE: Catalase + H2O2 Gas-Syringe Rig
  const gCat = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.violet, 'stroke-width': 4 }, gCat);
  T(gCat, 0, -178, 'PRACTICAL 2: CATALASE & O₂ GAS SYRINGE', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Conical flask with H2O2 + potato discs + rising O2 bubbles
  const fl = flask(gCat, 1.0, { level: 0.48, liquid: '#38BDF8', opacity: 0.5 }); tr(fl, -205, 58);
  // Potato discs at bottom of flask
  [-235, -205, -175].forEach(dx => E('ellipse', { cx: dx, cy: 132, rx: 14, ry: 7, fill: '#FDE68A', stroke: '#B45309', 'stroke-width': 2 }, gCat));
  const cBub = bubbles(gCat, -245, -15, 80, 130, { n: 12, r: 6.5, speed: 0.65, color: '#FFE45C', seed: 4 });
  T(gCat, -205, 178, 'Potato / liver discs\n+ H₂O₂ (water bath)', { size: 17, weight: 800, anchor: 'middle', fill: '#CBD5E1', font: FB, lh: 21 });
  // Bung & bent delivery tube to gas syringe
  E('rect', { x: -224, y: -44, width: 38, height: 18, rx: 4, fill: '#475569', stroke: '#94A3B8', 'stroke-width': 2 }, gCat);
  E('path', { d: 'M-205,-44 L-205,-96 L-28,-96 L-28,-20 L25,-20', fill: 'none', stroke: '#CFE7F5', 'stroke-width': 7, 'stroke-linejoin': 'round', 'stroke-linecap': 'round' }, gCat);
  // Gas syringe barrel (x: 25..265, y: -48..8)
  E('rect', { x: 25, y: -48, width: 240, height: 56, rx: 6, fill: 'rgba(200,230,250,0.12)', stroke: '#CFE7F5', 'stroke-width': 3.5 }, gCat);
  for (let m = 1; m <= 5; m++) E('line', { x1: 25 + m * 40, y1: -48, x2: 25 + m * 40, y2: -32, stroke: '#94A3B8', 'stroke-width': 2 }, gCat);
  const syrGas = E('rect', { x: 28, y: -44, width: 10, height: 48, fill: 'rgba(255,228,92,0.28)' }, gCat);
  const syrPlunger = G(gCat);
  E('rect', { x: 0, y: -44, width: 16, height: 48, rx: 2, fill: '#475569', stroke: '#E2E8F0', 'stroke-width': 2 }, syrPlunger);
  E('rect', { x: 16, y: -26, width: 65, height: 12, fill: '#94A3B8' }, syrPlunger);
  E('rect', { x: 80, y: -38, width: 10, height: 36, rx: 3, fill: '#E2E8F0' }, syrPlunger);
  const syrVal = T(gCat, 145, 48, 'O₂ collected: 0 cm³', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const eqC = chip(gCat, '2H₂O₂  →  2H₂O  +  O₂', { size: 22, fill: '#1E1B4B', stroke: '#A78BFA', sw: 2.5, color: '#FFFFFF' }); tr(eqC, 145, 114);

  // 7. Rate Calculation 2 (36 cm3 / 30 s = 1.2 cm3/s)
  const sRate2 = sci11Steps(d.fg, 'WORKED EXAMPLE 2: MEAN RATE = VOLUME ÷ TIME', [
    ['FORMULA', 'Mean rate = **volume of O₂ ÷ time**'],
    ['GIVEN', 'Volume = **36 cm³**  ·  Time = **30 s**'],
    ['DIVIDE', '36 cm³ ÷ 30 s = **1.2 cm³/s**'],
    ['CHECK', 'Never divide time by volume — **keep units!**'],
  ], { w: 730, stroke: SCI11.sky });

  // 8. Total O2 Volume vs Time (Substrate Runs Out!)
  const gRun = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.emerald, 'stroke-width': 4 }, gRun);
  T(gRun, 0, -168, 'O₂ VOLUME vs TIME: WHY DOES IT FLATTEN?', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('line', { x1: -265, y1: 112, x2: 275, y2: 112, stroke: '#94A3B8', 'stroke-width': 3 }, gRun);
  E('line', { x1: -265, y1: 112, x2: -265, y2: -115, stroke: '#94A3B8', 'stroke-width': 3 }, gRun);
  T(gRun, 5, 146, 'Time (s) →', { size: 19, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(gRun, -298, -2, 'O₂\nvol', { size: 18, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB, lh: 22 });
  const runCurve = E('path', { d: 'M-265,110 C-215,24 -165,-58 -70,-82 C15,-98 125,-100 260,-100', fill: 'none', stroke: '#56D69B', 'stroke-width': 5.5, pathLength: 1, 'stroke-dasharray': '1 1' }, gRun);
  T(gRun, -118, 48, 'Fast at start:\nplenty of H₂O₂', { size: 18, weight: 800, anchor: 'middle', fill: '#38BDF8', lh: 22 });
  T(gRun, 118, -50, 'FLATTENS OUT:\n**H₂O₂ substrate ran out!**', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C', boldFill: '#56D69B', lh: 25 });
  T(gRun, 0, 184, '✗ NOT denaturation! Catalase is intact — **substrate was used up!**', { size: 19, weight: 800, anchor: 'middle', fill: '#FCA5A5', boldFill: '#FFE45C', font: FB });

  d.shot(0, { set: 'stage', cast: { mole: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('tile') - 0.05, { set: 'stage', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('vars') - 0.05, { set: 'room', cast: { cell: { x: 205, y: 480, s: 0.96, mood: 'happy' } } })
    .shot(at('rate1') - 0.05, { set: 'stage', cast: { joule: { x: 205, y: 475, s: 0.96, mood: 'smug' } } })
    .shot(at('yaxis') - 0.05, { conf: 'rohan', cast: { rohan: { x: 240, y: 445, s: 1.0, mood: 'shock' } } })
    .shot(at('catrig') - 0.05, { set: 'stage', cast: { mole: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('rate2') - 0.05, { set: 'stage', cast: { joule: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('runout') - 0.05, { set: 'room', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'deadpan' } } });

  d.pop(gIod, at('iodine') + 0.05, end('iodine') + 0.2, 780, 385);
  d.pop(gTile, at('tile') + 0.05, end('tile') + 0.2, 780, 385);
  d.pop(sVars, at('vars') + 0.05, end('vars') + 0.2, 780, 385);
  d.pop(sRate1, at('rate1') + 0.05, end('rate1') + 0.2, 780, 385);
  d.pop(gYAxis, at('yaxis') + 0.05, end('yaxis') + 0.2, 785, 385);
  d.pop(gCat, at('catrig') + 0.05, end('catrig') + 0.2, 780, 385);
  d.pop(sRate2, at('rate2') + 0.05, end('rate2') + 0.2, 780, 385);
  d.pop(gRun, at('runout') + 0.05, end('runout') + 0.3, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('tile') && t <= end('tile') + 0.3) {
      const f = clamp((t - at('tile')) / Math.max(0.1, end('tile') - at('tile')));
      const activeIdx = Math.min(5, Math.floor(f * 7.8));
      wells.forEach(w => {
        w.drop.setAttribute('fill', w.idx <= activeIdx ? w.col : '#D97706');
      });
      const cur = wells[activeIdx];
      tr(pip, cur.wx, cur.wy - 42);
      const done = activeIdx >= 5;
      op(endRing, done ? 1 : 0);
      op(endTag, done ? 1 : 0);
    }
    if (t >= at('vars') && t <= end('vars') + 0.3) {
      const f = clamp((t - at('vars')) / Math.max(0.1, end('vars') - at('vars')));
      sVars.step(1 + f * 3.6);
    }
    if (t >= at('rate1') && t <= end('rate1') + 0.3) {
      const f = clamp((t - at('rate1')) / Math.max(0.1, end('rate1') - at('rate1')));
      sRate1.step(1 + f * 3.6);
    }
    if (t >= at('catrig') && t <= end('catrig') + 0.3) {
      const f = clamp((t - at('catrig')) / Math.max(0.1, end('catrig') - at('catrig')));
      cBub.upd(t, S.reduce ? 0.3 : 1);
      const px = lerp(35, 195, easeOut(f));
      tr(syrPlunger, px, 0);
      attr(syrGas, 'width', Math.max(4, px - 28));
      setText(syrVal, `O₂ collected: ${Math.round(lerp(0, 36, easeOut(f)))} cm³`);
    }
    if (t >= at('rate2') && t <= end('rate2') + 0.3) {
      const f = clamp((t - at('rate2')) / Math.max(0.1, end('rate2') - at('rate2')));
      sRate2.step(1 + f * 3.6);
    }
    if (t >= at('runout') && t <= end('runout') + 0.3) {
      const p = P(t, at('runout') + 0.15, 1.4, easeOut);
      runCurve.setAttribute('stroke-dashoffset', (1 - p).toFixed(4));
    }
  };
});
